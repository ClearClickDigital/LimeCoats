import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/Brand";

export const metadata: Metadata = {
  title: "Partnership | Limecoats",
  description: "Working with architects, developers and designers to finish lime spaces across India.",
};

export default function PartnershipPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-background pb-16 pt-32 md:pb-20">
          <div className="site-container">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <div className="flex justify-center text-olive-deep">
                  <SectionLabel index="">Partnership</SectionLabel>
                </div>
                <h1 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-tight text-foreground">
                  Made <em className="text-olive-deep">together</em>
                </h1>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  We work with architects, developers and designers to specify lime finishes that suit
                  each project — from concept and sample to application and aftercare.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}