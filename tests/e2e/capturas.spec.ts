import { test } from "@playwright/test";

/** Capturas de la vitrina en claro y oscuro, para revisar la marca a ojo en cada PR. */
for (const colorScheme of ["light", "dark"] as const) {
  test(`captura de /design-system en ${colorScheme}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/design-system");
    await page.screenshot({
      path: `test-results/capturas/design-system-${colorScheme}-${testInfo.project.name}.png`,
      fullPage: true,
    });
  });
}
