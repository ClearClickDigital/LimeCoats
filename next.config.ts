import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // All imagery is local and already optimised (WebP/PNG) by
    // scripts/optimize-assets.mjs; next/image still resizes on demand.
    formats: ["image/webp"],
    qualities: [75, 82, 85],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
