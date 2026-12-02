import Image from "next/image";
import NextLink from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, Section } from "@/components/layout";
import { Icon, Link } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cases } from "@/content/cases";
import { home } from "@/content/home";

export default function HomePage() {
  const { email, linkedin } = siteConfig.contact;

  return (
    <>
      <Section spacing="lg" aria-labelledby="hero-title">
        <Container>
          <p className="font-mono text-xs tracking-widest text-link uppercase">{home.kicker}</p>
          <h1
            id="hero-title"
            className="mt-4 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl"
          >
            {home.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{home.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Focus areas">
            {home.proof.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        id="work"
        spacing="md"
        className="scroll-mt-16 pt-0 md:pt-0"
        aria-labelledby="work-title"
      >
        <Container>
          <div className="flex flex-col gap-2 border-t border-border pt-10">
            <h2 id="work-title" className="text-2xl font-semibold">
              {home.workTitle}
            </h2>
            <p className="text-muted-foreground">{home.workIntro}</p>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {cases.map((item) => {
              const cover = item.screens.find((s) => s.width >= 1200) ?? item.screens[0];
              return (
                <li key={item.slug}>
                  <NextLink
                    href={`/work/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow duration-(--duration-base) hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <div className="border-b border-border bg-background p-3">
                      <Image
                        src={cover.src}
                        alt=""
                        width={cover.width}
                        height={cover.height}
                        sizes="(min-width: 768px) 560px, 100vw"
                        className="aspect-[16/10] w-full rounded-sm border border-border object-cover object-left-top"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <p className="font-mono text-xs text-muted-foreground">
                        {item.index} · {item.tags.join(" · ")}
                      </p>
                      <h3 className="text-xl font-semibold group-hover:underline">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.summary}</p>
                      <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-border pt-4">
                        {item.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="sr-only">{m.label}</dt>
                            <dd>
                              <span className="block font-mono text-2xl font-semibold">
                                {m.value}
                              </span>
                              <span className="mt-1 block text-xs text-muted-foreground">
                                {m.label}
                              </span>
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-link">
                        {siteConfig.ui.readMore}
                        <Icon icon={ArrowRight} size="sm" />
                      </span>
                    </div>
                  </NextLink>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section id="how-i-work" tone="primary" className="scroll-mt-16" aria-labelledby="how-title">
        <Container>
          <h2 id="how-title" className="text-2xl font-semibold">
            {home.bridgeTitle}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {home.bridge.map((col, i) => (
              <div key={col.title} className="border-t border-primary-foreground/25 pt-4">
                <p className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-lg font-semibold">{col.title}</h3>
                <p className="mt-2 text-sm opacity-85">{col.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="contact" className="scroll-mt-16" aria-labelledby="contact-title">
        <Container>
          <h2 id="contact-title" className="text-2xl font-semibold">
            {home.contactTitle}
          </h2>
          <p className="mt-2 text-muted-foreground">{home.contactBody}</p>
          <ul className="mt-4 flex flex-wrap gap-6">
            {email ? (
              <li>
                <Link href={`mailto:${email}`} variant="standalone">
                  {home.contactEmailLabel}: {email}
                </Link>
              </li>
            ) : null}
            {linkedin ? (
              <li>
                <Link href={linkedin} variant="standalone">
                  {home.contactLinkedinLabel}
                </Link>
              </li>
            ) : null}
          </ul>
        </Container>
      </Section>
    </>
  );
}
