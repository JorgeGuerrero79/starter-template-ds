# starter-template-ds

A starter template for branded products: **Next.js 16 + React 19 + Tailwind CSS 4** with a multi-brand design system (shadcn/ui pattern on **Base UI**), living documentation at `/design-system` and in Storybook, and tests with Vitest and Playwright.

Swap one brand file and every component re-themes, in light and dark mode, without touching component code.

## Highlights

- **Three token layers:** brand primitives → semantic roles → Tailwind utilities. Components only use roles, so they work with any brand.
- **Multi-brand by design:** each brand is a folder with its own tokens and fonts; switching brands is a one-line change.
- **Accessible by default:** semantic HTML, skip link, visible focus ring token, AA contrast in both themes, 24 px minimum touch targets, and `prefers-reduced-motion` support.
- **Quality gates:** linting, strict types, formatting, unit tests that render every story and check the AA contrast of every brand, Playwright smoke tests, and a Lighthouse target of 95+ in all four categories.

## Getting started

1. Click **Use this template → Create a new repository**.
2. Clone it and run:

```bash
pnpm install
pnpm dev # http://localhost:3000
```

3. Edit `config/site.ts` (name, URL, language, UI copy, and navigation).
4. Pick or create a brand (see below) and review `/design-system` in light and dark mode.
5. Replace the sample content in `content/`.
6. Deploy (for example on Vercel) and set `NEXT_PUBLIC_SITE_URL` to the final domain.

## Scripts

| Command                | What it does                                                                                  |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `pnpm dev`             | Development server (Turbopack)                                                                |
| `pnpm build`           | Production build (Turbopack)                                                                  |
| `pnpm build:webpack`   | Production build with webpack, for hosts where Turbopack does not run (for example Hostinger) |
| `pnpm start`           | Serves the production build                                                                   |
| `pnpm check`           | Lint + types + format + unit tests (must pass with no warnings)                               |
| `pnpm lint`            | ESLint                                                                                        |
| `pnpm typecheck`       | Generates route types and runs `tsc`                                                          |
| `pnpm format`          | Prettier with Tailwind class sorting                                                          |
| `pnpm test`            | Vitest + Testing Library (renders every story)                                                |
| `pnpm test:e2e`        | Playwright smoke tests against the build                                                      |
| `pnpm storybook`       | Storybook at http://localhost:6006                                                            |
| `pnpm build-storybook` | Static Storybook in `storybook-static/`                                                       |

First Playwright run: `pnpm exec playwright install chromium`.

## Structure

```text
app/
├─ layout.tsx            # brand fonts, theme, metadata, <html lang>
├─ page.tsx              # sample page
├─ design-system/        # token and component showcase
├─ blog/ · blog/[slug]/  # sample MDX routes
├─ sitemap.ts · robots.ts · opengraph-image.tsx
└─ globals.css           # Tailwind + token layers
brands/
├─ default/ · demo/      # tokens.css (primitives), fonts.ts (next/font), index.ts
├─ active.css            # ONE line: active brand tokens
└─ active.ts             # ONE line: active brand fonts and settings
styles/tokens/
├─ semantic.css          # roles (primary, surface, text…) for light and dark
└─ theme.css             # @theme inline: exposes roles to Tailwind
components/
├─ foundations/          # Storybook pages for color, typography, shape and icons
├─ ui/                   # Button, Link, Badge, Icon, Input, Textarea, Select, Checkbox, Card
├─ layout/               # Container, Section, Stack/Grid, Header/Nav, Footer
└─ site/                 # ThemeProvider, ThemeToggle, SkipLink
config/site.ts           # centralized copy and data (i18n-ready)
content/                 # MDX and page content
lib/tokens.ts            # role list shared by /design-system, Storybook and the contrast test
tests/e2e/               # Playwright smoke tests
.storybook/              # Storybook (nextjs-vite) + a11y + themes
```

## Tokens in three layers

1. **Primitives** (`brands/<brand>/tokens.css`): `--brand-*` and `--neutral-*` scales, states, `--radius-base`, `--icon-stroke`. The only layer that changes between brands.
2. **Roles** (`styles/tokens/semantic.css`): `--primary`, `--surface`, `--muted-foreground`, `--border`, `--focus-ring`… with values for light (`:root`) and dark (`.dark`).
3. **Tailwind** (`styles/tokens/theme.css`): `bg-primary`, `text-muted-foreground`, `rounded-md`, `font-display`. Tailwind's default palette is turned off so no one ships off-system colors.

## Adding a brand

1. Copy `brands/default/` to `brands/<brand>/` and update `id` and `name` in `index.ts`.
2. In `tokens.css`, set the color scales, `--radius-base`, and `--icon-stroke` from the brand guidelines.
3. In `fonts.ts`, declare up to two families with `next/font/google` (or `next/font/local` for licensed fonts), exposing `--font-brand-sans`, `--font-brand-display`, and `--font-brand-mono`. Add `--font-brand-accent` if the brand has a third voice for quotes or taglines (`font-accent`).
4. Point `brands/active.css` and `brands/active.ts` to the new brand.
5. If headings are always uppercase, set `--display-transform: uppercase` in `tokens.css`. Fonts with a single weight (such as Anton) are never faux-bolded.
6. Run `pnpm test`: it fails if the brand misses a role or any pair falls below AA in either theme. Then review `/design-system` and Storybook by eye.

If a role misses AA, override it **in the brand's `tokens.css`**, never in components. Example (from `brands/demo`): `:root:not(.dark) { --primary: var(--brand-700); }`. To make a brand light-only, set `darkMode: false` in its `index.ts`.

## Components

Components follow the shadcn/ui pattern: the code lives in the repo and is meant to be edited. Variants use `class-variance-authority` and `cn()` (`clsx` + `tailwind-merge`) so `className` always wins. Interactive pieces (Button, Input, Select, Checkbox) are built on [Base UI](https://base-ui.com) primitives.

- **Icon** wraps `lucide-react` and reads `--icon-size-*` and `--icon-stroke`.
- **Button as a link:** `<Button nativeButton={false} render={<NextLink href="/x" />}>…</Button>`.
- Complex interactive components (Dialog, Dropdown, Tabs, Toast, Tooltip) are added per project with `pnpm dlx shadcn@latest add <component>`.

## Storybook

Run `pnpm storybook` and go in this order when a new brand arrives:

1. **Fundamentos:** color, typography, shape and icons. Switch light and dark from the toolbar until the brand looks right here.
2. **UI:** Button, Input and Card first, since they use most roles. Then the rest.
3. **Layout:** Header, Footer and page sections.

The Accessibility panel lists the violations of each story. If something looks off, fix the brand tokens, not the component.

Every component has a `*.stories.tsx`; `components/stories.test.tsx` renders all stories in Vitest, so a broken story fails `pnpm test`.

## Decisions

| Topic       | Choice                                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| Framework   | Next.js 16 (App Router, Cache Components) + React 19 + strict TypeScript                             |
| Styling     | Tailwind CSS 4 with `@theme` through PostCSS (same pipeline in Next.js and Storybook); tokens in CSS |
| Components  | shadcn/ui pattern on Base UI + cva + tailwind-merge                                                  |
| Icons       | Lucide wrapped in `Icon`                                                                             |
| Fonts       | `next/font`, CSS variables, one `fonts.ts` per brand                                                 |
| Theme       | Light + dark with `next-themes`; can be turned off per brand                                         |
| Content     | MDX in the repo (`@next/mdx`)                                                                        |
| i18n        | Not included; copy lives in `config/site.ts` and `content/`, `lang` is configurable                  |
| DS docs     | `/design-system` (stakeholders) + Storybook 11 with a11y addon (development)                         |
| Testing     | Vitest + Testing Library; Playwright smoke tests on desktop and mobile                               |
| Performance | Lighthouse ≥ 95 in all four categories (production build, mobile)                                    |

## Conventions

- PascalCase components, kebab-case files, `--color-<role>` tokens in Tailwind.
- `"use client"` only where needed (interactive Base UI, theme, active navigation).
- No hard-coded copy inside components: it lives in `config/site.ts` or `content/`.
- Conventional commits (`feat:`, `fix:`, `docs:`, `chore:`…).
