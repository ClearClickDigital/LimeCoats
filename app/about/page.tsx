import type { Metadata } from "next";

import { RecentWork } from "@/components/site/RecentWork";
import { AboutArtisans } from "@/components/site/AboutArtisans";
import { AboutPrinciples } from "@/components/site/AboutPrinciples";
import { AboutStory } from "@/components/site/AboutStory";
import { HowWeWork } from "@/components/site/HowWeWork";
import { PageBanner } from "@/components/site/PageBanner";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { pageMetadata } from "@/lib/site";

// Ported from src/routes/about.tsx. Title, description and the shorter
// Open Graph copy are unchanged from the source route's head().
export const metadata: Metadata = pageMetadata({
  title: "About — Limecoats | Luxury Lime Finishes",
  description:
    "Mumbai-based lime plaster artisans finishing walls by hand across India. Meet the team and craft behind Limecoats.",
  ogTitle: "About — Limecoats",
  ogDescription: "Mumbai-based lime plaster artisans finishing walls by hand across India.",
  path: "/about",
  ogImage: "/og/about.jpg",
  ogImageAlt: "A lime plaster wall with softly lit arched niches",
});

export default function AboutRoute() {
  return (
    <>
      <SiteHeader />
      {/* <main> landmark added for parity with the home route (no visual change). */}
      <main>
        <PageBanner
          heading={
            <>
              About <em className="text-olive-soft">Us</em>
            </>
          }
          paragraph="Mumbai-based lime plaster artisans, finishing walls by hand across India."
          image="/assets/about-us-1.webp"
          imagePosition="right center"
        />
        <AboutStory />
        <AboutPrinciples />
        <HowWeWork />
        <AboutArtisans />
        <RecentWork
          label="Recent work"
          heading={
            <>
              Walls we are <em className="text-olive-deep">proud of</em>
            </>
          }
          description="Homes, studios and restaurants finished by hand, in Mumbai and beyond."
          showTopFade={false}
        />
      </main>
      <SiteFooter />
    </>
  );
}
