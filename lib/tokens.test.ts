/**
 * El contrato del design system: cada marca de brands/ define todos los roles
 * y cumple contraste AA en claro y en oscuro.
 */
import fs from "node:fs";
import path from "node:path";

import { contrast, resolveTokens, type Theme } from "./contrast";
import { colorRoles, nonTextPairs, statusRoles, textPairs } from "./tokens";

const read = (...parts: string[]) => fs.readFileSync(path.join(process.cwd(), ...parts), "utf8");

const brands = fs
  .readdirSync(path.join(process.cwd(), "brands"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const themes: Theme[] = ["light", "dark"];

describe.each(brands)("marca %s", (brand) => {
  describe.each(themes)("tema %s", (theme) => {
    const tokens = resolveTokens(
      [read("styles", "tokens", "semantic.css"), read("brands", brand, "tokens.css")],
      theme,
    );
    const color = (role: string) => tokens.get(`--${role}`) ?? "";

    it("define todos los roles de color", () => {
      const roles = [...colorRoles.flatMap(({ name, fg }) => [name, fg]), ...statusRoles];
      expect(roles.filter((role) => !/^#[0-9a-f]{6}$/i.test(color(role)))).toEqual([]);
    });

    it.each(textPairs)("texto %s sobre %s llega a 4.5:1", (fg, bg) => {
      expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(4.5);
    });

    it.each(nonTextPairs)("%s sobre %s llega a 3:1", (fg, bg) => {
      expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(3);
    });
  });
});

it("los componentes no traen colores fijos: solo usan roles", () => {
  const files = fs
    .readdirSync(path.join(process.cwd(), "components"), { recursive: true, encoding: "utf8" })
    .filter((file) => /\.tsx?$/.test(file) && !/\.(test|stories)\.tsx?$/.test(file));
  expect(
    files.filter((file) => /#[0-9a-f]{3,8}\b|rgba?\(/i.test(read("components", file))),
  ).toEqual([]);
});
