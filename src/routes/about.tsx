import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageBanner } from "@/components/site/PageBanner";
import { AboutStory } from "@/components/site/AboutStory";
import { AboutPrinciples } from "@/components/site/AboutPrinciples";
import { AboutArtisans } from "@/components/site/AboutArtisans";
import { TrustedCarousel } from "@/components/TrustedCarousel";
import { HowWeWork } from "@/components/site/HowWeWork";
import aboutArch from "@/assets/about_us_1.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Limecoats | Luxury Lime Finishes" },
      {
        name: "description",
        content:
          "Mumbai-based lime plaster artisans finishing walls by hand across India. Meet the team and craft behind Limecoats.",
      },
      { property: "og:title", content: "About — Limecoats" },
      {
        property: "og:description",
        content:
          "Mumbai-based lime plaster artisans finishing walls by hand across India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <>
      <SiteHeader />
      <PageBanner
        heading={
          <>
            About <em className="text-olive-soft">Us</em>
          </>
        }
        paragraph="Mumbai-based lime plaster artisans, finishing walls by hand across India."
        image={aboutArch}
        imagePosition="right center"
      />
      <AboutStory />
      <AboutPrinciples />
      <HowWeWork />
      <AboutArtisans />
      <TrustedCarousel />
      <SiteFooter />
    </>
  );
}