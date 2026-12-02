import type { DiagramNode } from "@/content/cases";
import { cn } from "@/lib/utils";

export type SystemDiagramProps = {
  title: string;
  caption: string;
  nodes: readonly DiagramNode[];
  labels: { ai: string; gate: string };
};

/**
 * Diagrama de flujo en HTML (vectorial, legible y accesible).
 * Fila en escritorio, columna en móvil. Lima = paso de IA; borde punteado = aprobación humana.
 */
export function SystemDiagram({ title, caption, nodes, labels }: SystemDiagramProps) {
  return (
    <figure className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      <figcaption className="mb-5">
        <p className="font-display text-lg font-semibold">{title}</p>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{caption}</p>
      </figcaption>
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:flex-wrap lg:items-stretch">
        {nodes.map((node, i) => (
          <li
            key={node.label}
            className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center"
          >
            <div
              className={cn(
                "flex min-h-[4.5rem] flex-col justify-center rounded-md border px-3 py-2 lg:w-[9.5rem]",
                node.kind === "ai" && "border-primary/20 bg-accent text-accent-foreground",
                node.kind === "gate" && "border-2 border-dashed border-primary bg-background",
                (!node.kind || node.kind === "step") && "border-border bg-background",
              )}
            >
              <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                {String(i + 1).padStart(2, "0")}
                {node.kind === "ai"
                  ? ` · ${labels.ai}`
                  : node.kind === "gate"
                    ? ` · ${labels.gate}`
                    : ""}
              </span>
              <span className="text-sm font-semibold">{node.label}</span>
              {node.detail ? (
                <span className="text-xs text-muted-foreground">{node.detail}</span>
              ) : null}
            </div>
            {i < nodes.length - 1 ? (
              <span aria-hidden="true" className="self-center font-mono text-muted-foreground">
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
