/**
 * Roles que muestran /design-system y Storybook, y que revisa lib/tokens.test.ts.
 * Son los mismos en todas las marcas.
 */
export const colorRoles = [
  { name: "background", fg: "foreground" },
  { name: "surface", fg: "surface-foreground" },
  { name: "muted", fg: "muted-foreground" },
  { name: "primary", fg: "primary-foreground" },
  { name: "secondary", fg: "secondary-foreground" },
  { name: "accent", fg: "accent-foreground" },
  { name: "danger", fg: "danger-foreground" },
] as const;

export const statusRoles = [
  "success",
  "warning",
  "danger",
  "link",
  "border",
  "input",
  "focus-ring",
] as const;

export const typeScale = [
  { className: "text-5xl font-bold font-display", label: "Display · text-5xl" },
  { className: "text-3xl font-bold font-display", label: "H1 · text-3xl" },
  { className: "text-2xl font-semibold font-display", label: "H2 · text-2xl" },
  { className: "text-xl font-semibold font-display", label: "H3 · text-xl" },
  { className: "text-base", label: "Texto · text-base" },
  { className: "text-sm text-muted-foreground", label: "Secundario · text-sm" },
  { className: "text-lg font-accent italic", label: "Remate · font-accent" },
  { className: "font-mono text-sm", label: "Mono · font-mono" },
] as const;

export const radii = [
  "rounded-sm",
  "rounded-md",
  "rounded-lg",
  "rounded-xl",
  "rounded-full",
] as const;

/** Texto normal: contraste mínimo AA de 4.5:1. */
export const textPairs = [
  ["foreground", "background"],
  ["surface-foreground", "surface"],
  ["muted-foreground", "background"],
  ["muted-foreground", "surface"],
  ["muted-foreground", "muted"],
  ["primary-foreground", "primary"],
  ["primary-foreground", "primary-hover"],
  ["secondary-foreground", "secondary"],
  ["secondary-foreground", "secondary-hover"],
  ["accent-foreground", "accent"],
  ["danger-foreground", "danger"],
  ["link", "background"],
  ["link", "surface"],
  ["success", "background"],
  ["warning", "background"],
  ["danger", "background"],
] as const;

/** Bordes de campos y anillo de foco: contraste mínimo de 3:1 (WCAG 1.4.11). */
export const nonTextPairs = [
  ["input", "background"],
  ["focus-ring", "background"],
  ["focus-ring", "surface"],
] as const;
