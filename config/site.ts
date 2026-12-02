/**
 * Textos y datos del sitio en un solo lugar.
 * Ningún componente debe tener textos fijos: léelos de aquí o de content/.
 */
export const siteConfig = {
  name: "Jorge Guerrero",
  description:
    "Lead Product Designer and design technologist. I design the systems behind AI products, complex workflows and design systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  lang: "en",
  locale: "en_US",
  author: "Jorge Guerrero",
  nav: [
    { href: "/#work", label: "Work" },
    { href: "/#how-i-work", label: "How I work" },
    { href: "/#contact", label: "Contact" },
  ],
  // TODO(Jorge): confirmar correo y LinkedIn antes de publicar.
  contact: {
    email: "",
    linkedin: "",
  },
  social: [] as readonly { href: string; label: string }[],
  ui: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    themeToggle: "Change theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    notFoundTitle: "Page not found",
    notFoundBody: "The page you are looking for does not exist or has moved.",
    backHome: "Back to home",
    readMore: "Read the case",
    rights: "All rights reserved.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
