import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { typeScale } from "@/lib/tokens";

type TypographyArgs = { texto: string };

const meta: Meta<TypographyArgs> = {
  title: "Fundamentos/Tipografía",
  tags: ["autodocs"],
  args: { texto: "Diseño claro para personas reales" },
};

export default meta;
type Story = StoryObj<TypographyArgs>;

/** Cambia el texto en Controls para probar acentos, eñes y títulos largos de la marca. */
export const Escala: Story = {
  render: ({ texto }) => (
    <div className="flex max-w-3xl flex-col gap-6">
      {typeScale.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <span className="font-mono text-xs text-muted-foreground">{item.label}</span>
          <p className={item.className}>{texto}</p>
        </div>
      ))}
    </div>
  ),
};

/** Un título real, con el tratamiento de la marca (`--display-transform`). */
export const Titulo: Story = {
  name: "Título con remate",
  render: ({ texto }) => (
    <div className="flex max-w-2xl flex-col gap-3">
      <h2 className="text-4xl font-bold">{texto}</h2>
      <p className="font-accent text-xl italic">Y un remate con la fuente de acento.</p>
    </div>
  ),
};
