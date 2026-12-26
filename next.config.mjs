import createMDX from "@next/mdx";

/**
 * En .mjs (no .ts) para que también cargue en hostings donde Next no puede
 * compilar su configuración, como Hostinger.
 * @type {import("next").NextConfig}
 */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
