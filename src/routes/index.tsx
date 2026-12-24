import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Benefits } from "@/components/site/Benefits";
import { Finishes } from "@/components/site/Finishes";
import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Reels } from "@/components/site/Reels";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Testimonials } from "@/components/site/Testimonials";

const title = "Limecoats — Luxury Lime Finishes | Lime plaster in Mumbai";
const description =
  "Breathable, zero-VOC lime plaster, Venetian, terrazzo and bespoke natural finishes, hand applied across India. Visit the Limecoats Experience Centre in Andheri (W), Mumbai.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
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
