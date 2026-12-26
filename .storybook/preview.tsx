import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview } from "@storybook/nextjs-vite";

import { brand } from "../brands/active";

import "../app/globals.css";

// Las fuentes van en <html>, igual que en app/layout.tsx: así también las
// reciben los menús que Base UI dibuja fuera de la historia (p. ej. Select).
document.documentElement.classList.add(...brand.fontVariables.split(" "));

const preview: Preview = {
  parameters: {
    layout: "centered",
    nextjs: { appDirectory: true },
    controls: { matchers: { color: /(background|color)$/i } },
    options: {
      storySort: {
        order: ["Fundamentos", ["Color", "Tipografía", "Forma e íconos"], "UI", "Layout"],
      },
    },
    // Las violaciones se ven en el panel Accessibility de cada historia
    a11y: { test: "error" },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-6 font-sans text-foreground">
        <Story />
      </div>
    ),
    withThemeByClassName({
      themes: { claro: "", oscuro: "dark" },
      defaultTheme: "claro",
    }),
  ],
};

export default preview;
