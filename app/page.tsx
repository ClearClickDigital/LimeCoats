import type { Metadata } from "next";

import { About } from "@/components/site/About";
import { Benefits } from "@/components/site/Benefits";
import { Finishes } from "@/components/site/Finishes";
import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Reels } from "@/components/site/Reels";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Testimonials } from "@/components/site/Testimonials";
import { pageMetadata } from "@/lib/site";

// Ported from src/routes/index.tsx (title + description unchanged).
const title = "Limecoats — Luxury Lime Finishes | Lime plaster in Mumbai";
const description =
  "Breathable, zero-VOC lime plaster, Venetian, terrazzo and bespoke natural finishes, hand applied across India. Visit the Limecoats Experience Centre in Andheri (W), Mumbai.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  ogImage: "/og/home.jpg",
  ogImageAlt: "Sunlight raking across a hand-finished lime plaster wall with an arched niche",
});

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Benefits />
        <Finishes />
        <Projects />
        <Testimonials />
        <Reels />
      </main>
      <SiteFooter />
    </>
  );
}
