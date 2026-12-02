import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Container, Section } from "@/components/layout";
import { SystemDiagram } from "@/components/portfolio/system-diagram";
import { Link } from "@/components/ui";
import { cases, getCase } from "@/content/cases";
import { home } from "@/content/home";

const L = home.caseLabels;

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  return { title: item.title, description: item.summary };
}

function SectionHeading({ n, children, id }: { n: string; children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="flex items-baseline gap-3 text-2xl font-semibold">
      <span className="font-mono text-sm text-link">{n}</span>
      {children}
    </h2>
  );
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const i = cases.findIndex((c) => c.slug === item.slug);
  const next = cases[(i + 1) % cases.length] ?? item;
  const hero = item.screens.find((s) => s.width >= 1200) ?? item.screens[0];
  const others = item.screens.filter((s) => s !== hero);

  return (
    <article>
      <Section spacing="md" aria-labelledby="case-title">
        <Container>
          <Link href="/#work" variant="standalone" className="text-sm">
            ← {L.back}
          </Link>
          <p className="mt-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {item.index} · {item.tags.join(" · ")}
          </p>
          <h1
            id="case-title"
            className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {item.title}
          </h1>
          <p className="mt-4 max-w-3xl text-xl text-muted-foreground">{item.hook}</p>
          <dl className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            {item.metrics.map((m) => (
              <div key={m.label} className="border-l-2 border-link pl-4">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold">{m.value}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <figure className="mt-10 rounded-lg border border-border bg-surface p-3 sm:p-4">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="(min-width: 1152px) 1120px, 100vw"
              className="w-full rounded-sm border border-border"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">{hero.caption}</figcaption>
          </figure>
        </Container>
      </Section>

      <Section tone="primary" spacing="sm" aria-label="Summary">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {(
              [
                [L.ambiguity, item.band.ambiguity],
                [L.ownership, item.band.ownership],
                [L.impact, item.band.impact],
              ] as const
            ).map(([label, text]) => (
              <div key={label}>
                <p className="font-mono text-xs tracking-wide uppercase opacity-70">{label}</p>
                <p className="mt-2 text-sm leading-relaxed opacity-90">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="s-problem">
        <Container size="md">
          <SectionHeading n="01" id="s-problem">
            {L.problem}
          </SectionHeading>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                {L.context}
              </dt>
              <dd className="mt-1">{item.context}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                {L.role}
              </dt>
              <dd className="mt-1">{item.role}</dd>
            </div>
          </dl>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            {item.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="s-system">
        <Container>
          <SectionHeading n="02" id="s-system">
            {L.system}
          </SectionHeading>
          <div className="mt-6 space-y-6">
            <SystemDiagram {...item.diagram} labels={home.diagramLabels} />
            {item.secondaryDiagram ? (
              <SystemDiagram {...item.secondaryDiagram} labels={home.diagramLabels} />
            ) : null}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="s-decisions">
        <Container size="md">
          <SectionHeading n="03" id="s-decisions">
            {L.decisions}
          </SectionHeading>
          <ol className="mt-6 space-y-6">
            {item.decisions.map((d, n) => (
              <li key={d.title} className="grid gap-1 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-sm text-muted-foreground">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <p className="mt-1 text-muted-foreground">{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {item.tradeOff ? (
            <div className="mt-10 rounded-lg border border-border bg-surface p-5">
              <h3 className="text-lg font-semibold">{L.tradeOff}</h3>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    [L.constraint, item.tradeOff.constraint],
                    [L.options, item.tradeOff.options],
                    [L.choice, item.tradeOff.choice],
                    [L.cost, item.tradeOff.cost],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-mono text-xs tracking-wide text-link uppercase">{label}</dt>
                    <dd className="mt-1 text-sm">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </Container>
      </Section>

      {others.length > 0 ? (
        <Section tone="surface" aria-labelledby="s-execution">
          <Container>
            <SectionHeading n="04" id="s-execution">
              {L.execution}
            </SectionHeading>
            <div className="mt-6 space-y-8">
              {others.map((s) => (
                <figure
                  key={s.src}
                  className="rounded-lg border border-border bg-background p-3 sm:p-4"
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes="(min-width: 1152px) 1120px, 100vw"
                    className="w-full rounded-sm border border-border"
                  />
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section aria-labelledby="s-results">
        <Container size="md">
          <SectionHeading n={others.length > 0 ? "05" : "04"} id="s-results">
            {L.results}
          </SectionHeading>
          <ul className="mt-6 space-y-3">
            {item.results.map((r) => (
              <li key={r} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-link" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          {item.proof ? (
            <div className="mt-10">
              <h3 className="text-lg font-semibold">{L.proof}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {item.proof.map((p) => (
                  <li key={p.title} className="rounded-lg border border-border bg-surface p-4">
                    <p className="font-semibold">{p.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-10 border-t border-border pt-6">
            <h3 className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              {L.learned}
            </h3>
            <p className="mt-2 text-xl leading-relaxed">{item.learned}</p>
          </div>
          {item.footnote ? (
            <p className="mt-6 text-sm text-muted-foreground italic">{item.footnote}</p>
          ) : null}
        </Container>
      </Section>

      <Section tone="primary" spacing="sm" aria-label={L.next}>
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-wide uppercase opacity-70">{L.next}</p>
          <Link href={`/work/${next.slug}`} variant="plain" className="text-xl font-semibold">
            {next.title} →
          </Link>
        </Container>
      </Section>
    </article>
  );
}
