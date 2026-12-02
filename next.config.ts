import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a plain-files version of the site (used for the shareable preview).
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  cacheComponents: !isExport, // the plain-files export uses the classic static model
  partialPrefetching: !isExport,
  images: {
    // Engraved illustrations have fine line detail, so they use quality 85; photos/screenshots can use 75.
    qualities: [75, 85],
    unoptimized: isExport, // plain files can't use the image optimiser, so images are served as-is
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
