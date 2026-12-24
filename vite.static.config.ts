import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Separate static build for Hostinger shared hosting (no Node on the server).
// The default `vite.config.ts` builds a Cloudflare-module SSR server; this config
// uses Nitro's `static` preset and prerenders "/" and "/projects" to HTML so the
// site is fully static and works when opened/refreshed directly.
export default defineConfig({
  nitro: {
    preset: "static",
    prerender: { routes: ["/", "/projects"] },
  },
});
