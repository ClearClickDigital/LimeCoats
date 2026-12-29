import type { Metadata } from "next";

/**
 * Single source of truth for the site's public origin.
 *
 * ⚠️ PLACEHOLDER: the production domain has not been confirmed yet.
 * `https://YOUR-DOMAIN.example` is a reserved placeholder (RFC 2606 `.example`)
 * and MUST be replaced — either here or by setting NEXT_PUBLIC_SITE_URL in the
 * deployment environment (see .env.example) — before going live.
 *
 * It is used for: canonical URLs, og:url, og:image, twitter:image, JSON-LD,
 * sitemap.xml and robots.txt.
 */
function normaliseOrigin(raw: string): string {
  // Lower-cases the host and strips any path / trailing slash so every URL
  // built from SITE_URL is consistent (canonical, OG, JSON-LD, sitemap).
  try {
    return new URL(raw).origin;
  } catch {
    return raw.replace(/\/+$/, "");
  }
}

export const SITE_URL = normaliseOrigin(
  process.env["NEXT_PUBLIC_SITE_URL"] ?? "https://YOUR-DOMAIN.example",
);

export const SITE_NAME = "Limecoats";

export const SITE_DESCRIPTION =
  "Premium lime plaster and natural surface finishes, hand applied across India from Mumbai.";

/** Turn a root-relative path into an absolute URL on SITE_URL. */
export function absoluteUrl(pathname = "/"): string {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

type PageMetadataInput = {
  /** Full document title (absolute — no template is appended). */
  title: string;
  description: string;
  /** Root-relative route, e.g. "/about". Used for canonical + og:url. */
  path: string;
  /** Root-relative 1200x630 social card, e.g. "/og/about.jpg". */
  ogImage: string;
  ogImageAlt: string;
  /** Optional Open Graph overrides (the source app used shorter OG copy on /about). */
  ogTitle?: string;
  ogDescription?: string;
};

/**
 * Builds complete per-page metadata with ABSOLUTE canonical, og:url, og:image
 * and twitter:image URLs.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogImage,
  ogImageAlt,
  ogTitle,
  ogDescription,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl(ogImage);
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [{ url: image, alt: ogImageAlt }],
    },
  };
}
