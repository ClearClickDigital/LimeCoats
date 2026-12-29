import type { Metadata, Viewport } from "next";
import { Cardo, Cinzel, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { contact, socials } from "@/lib/site-content";

// ---------------------------------------------------------------------------
// Fonts — replaces the Google Fonts <link> that lived in routes/__root.tsx.
// Same families, weights and styles, self-hosted by next/font at build time.
// The CSS variables are consumed by --font-display / --font-sans /
// --font-wordmark in app/globals.css.
// ---------------------------------------------------------------------------
const cardo = Cardo({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cardo",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

// ---------------------------------------------------------------------------
// Root metadata (replaces the head() in routes/__root.tsx). Each page sets its
// own complete metadata object via pageMetadata() in src/lib/site.ts.
// ---------------------------------------------------------------------------
const DEFAULT_TITLE = "Limecoats — Luxury Lime Finishes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Limecoats" }],
  openGraph: {
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image" },
  icons: [{ rel: "icon", url: "/favicon.png", type: "image/png" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// ---------------------------------------------------------------------------
// Structured data (Organization + LocalBusiness). Built only from details that
// already exist in src/lib/site-content.ts; URLs are absolute on SITE_URL.
// ---------------------------------------------------------------------------
const socialUrls = Object.values(socials).map((social) => social.href);
const telephone = contact.phoneHref.replace(/^tel:/, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: contact.legalName,
      url: `${SITE_URL}/`,
      logo: absoluteUrl("/assets/limecoats-mark.png"),
      email: contact.email,
      telephone,
      sameAs: socialUrls,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: absoluteUrl("/og/home.jpg"),
      logo: absoluteUrl("/assets/limecoats-mark.png"),
      telephone,
      email: contact.email,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "33/H, Laxmi Industrial Estate, New Link Road, Andheri (W)",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400053",
        addressCountry: "IN",
      },
      areaServed: "India",
      sameAs: socialUrls,
    },
  ],
};

// Escape "<" so the JSON can never terminate the surrounding <script> element.
const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cardo.variable} ${cinzel.variable} ${instrumentSans.variable}`}>
      <body>
        <LenisProvider>
          {children}
        </LenisProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString }} />
      </body>
    </html>
  );
}
