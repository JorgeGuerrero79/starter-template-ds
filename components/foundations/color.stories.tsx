import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { colorRoles, statusRoles } from "@/lib/tokens";

const meta = {
  title: "Fundamentos/Color",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Los roles de color de la marca activa. Los componentes usan estos nombres, nunca un valor fijo. Cambia de tema en la barra de arriba para revisar claro y oscuro.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Cada fondo con el texto que le toca. El contraste AA lo revisa `lib/tokens.test.ts`. */
export const FondosYTexto: Story = {
  name: "Fondos y texto",
  render: () => (
    <ul className="grid w-full grid-cols-2 gap-4 sm:w-160 sm:grid-cols-3">
      {colorRoles.map((role) => (
        <li
          key={role.name}
          className="flex h-28 flex-col justify-end rounded-md border border-border p-3 text-sm"
          style={{ background: `var(--${role.name})`, color: `var(--${role.fg})` }}
        >
          <span className="font-semibold">{role.name}</span>
          <span className="font-mono text-xs">{role.fg}</span>
        </li>
      ))}
    </ul>
  ),
};

/** Estados, enlaces, bordes y foco. */
export const EstadosYBordes: Story = {
  name: "Estados y bordes",
  render: () => (
    <ul className="flex flex-wrap gap-5">
      {statusRoles.map((role) => (
        <li key={role} className="flex items-center gap-2 text-sm">
          <span
            aria-hidden
            className="size-8 rounded-full border border-border"
            style={{ background: `var(--${role})` }}
          />
          <code className="font-mono">{role}</code>
        </li>
      ))}
    </ul>
  ),
};
