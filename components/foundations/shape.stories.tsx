import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bell, Heart, Mail, Search, Settings, Star } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { radii } from "@/lib/tokens";

const meta = {
  title: "Fundamentos/Forma e íconos",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Todos los radios salen de `--radius-base`. */
export const Radios: Story = {
  render: () => (
    <ul className="flex flex-wrap items-end gap-6">
      {radii.map((radius) => (
        <li key={radius} className="flex flex-col items-center gap-2">
          <span className={`size-16 border-2 border-primary bg-accent ${radius}`} />
          <code className="font-mono text-xs">{radius}</code>
        </li>
      ))}
    </ul>
  ),
};

/** El grosor del trazo es de la marca (`--icon-stroke`). */
export const Iconos: Story = {
  name: "Íconos",
  render: () => (
    <div className="flex flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-4">
          <code className="w-6 font-mono text-xs">{size}</code>
          {[Star, Mail, Search, Bell, Heart, Settings].map((icon, index) => (
            <Icon key={index} icon={icon} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
