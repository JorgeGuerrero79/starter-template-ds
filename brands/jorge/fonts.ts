import { Inter, JetBrains_Mono } from "next/font/google";

/** Inter para todo el texto + JetBrains Mono para etiquetas, números de sección y métricas. */
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-brand-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-brand-mono",
  display: "swap",
});

export const fontVariables = [sans.variable, mono.variable].join(" ");
