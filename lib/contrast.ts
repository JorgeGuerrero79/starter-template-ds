/**
 * Lee los tokens CSS (roles + marca) como lo haría el navegador y calcula contraste.
 * Solo lo usan las pruebas: no llega al sitio.
 */
export type Theme = "light" | "dark";

type Rule = { selector: string; declarations: [name: string, value: string][] };

function parseRules(css: string): Rule[] {
  const clean = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*\s*\}/g, "");
  return [...clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector = "", body = ""]) => ({
    selector: selector.trim(),
    declarations: [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(
      ([, name = "", value = ""]): [string, string] => [name, value.trim()],
    ),
  }));
}

/** Especificidad del selector en ese tema, o null si no aplica. */
function specificity(selector: string, theme: Theme): number | null {
  const lightOnly = selector.includes(":not(.dark)");
  const darkOnly = !lightOnly && selector.includes(".dark");
  if ((lightOnly && theme === "dark") || (darkOnly && theme === "light")) return null;
  return (selector.match(/:root|\.dark|\[data-brand[^\]]*\]/g) ?? []).length;
}

/** Da una función que lee el valor final de una variable. `sheets` va en el orden de app/globals.css. */
export function resolveTokens(sheets: string[], theme: Theme): (name: string) => string {
  const winners = new Map<string, { weight: number; value: string }>();
  for (const { selector, declarations } of sheets.flatMap(parseRules)) {
    const weight = specificity(selector, theme);
    if (weight === null) continue;
    for (const [name, value] of declarations) {
      const current = winners.get(name);
      if (!current || current.weight <= weight) winners.set(name, { weight, value });
    }
  }

  /** Sigue las referencias var(--x) hasta el valor; "" si alguna no está definida. */
  const resolve = (name: string, trail: string[] = []): string => {
    const value = trail.includes(name) ? undefined : winners.get(name)?.value;
    const next = value && /^var\((--[\w-]+)\)$/.exec(value)?.[1];
    return next ? resolve(next, [...trail, name]) : (value ?? "");
  };
  return resolve;
}

function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Color no válido: ${hex} (usa #rrggbb)`);
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
