import type { NextConfig } from "next";

/* Static export: `next build` writes a complete static website to out/
   (no Node.js server needed – deploy to Netlify, Hostinger or any web host).
   Security headers, redirects and caching are written by scripts/postbuild.mjs. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,                 // /product-paneer/ – same addresses as the previous site
  images: { unoptimized: true },       // photos are pre-optimised (WebP + half-size copies)
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
