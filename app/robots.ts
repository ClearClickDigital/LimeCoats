import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/**
 * Replaces public/robots.txt from the TanStack Start app, keeping the same
 * intent: every listed crawler (Googlebot, Bingbot, Twitterbot,
 * facebookexternalhit, and the rest) may index the whole site. Adds the
 * absolute sitemap URL so search engines can discover /sitemap.xml.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: "Twitterbot", allow: "/" },
      { userAgent: "facebookexternalhit", allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
