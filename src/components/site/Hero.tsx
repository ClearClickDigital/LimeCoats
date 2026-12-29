import Image from "next/image";

import { BrandMark } from "./Brand";
import { CornerButton } from "./CornerButton";

const facts = ["Zero VOC", "Toxin-free", "Applied by hand"];

// Optimised copy of the original src/assets/hero image.webp (served from public/).
const heroImage = "/assets/hero.webp";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink text-cream"
    >
      <Image
        src={heroImage}
        alt="Sunlight raking across a hand-finished lime plaster wall with an arched niche"
        fill
        preload
        sizes="100vw"
        quality={85}
        decoding="async"
        className="hero-settle absolute inset-0 -z-20 h-full w-full object-cover object-[62%_50%]"
      />
      {/* A light black veil: a touch more at the top for the header and the foot for the facts,
          and a soft pool behind the centred brand block. The wall stays visible around it. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/45 via-ink/15 to-ink/60" />
      <div className="absolute inset-0 -z-10 bg-radial from-ink/30 to-transparent to-55%" />

      <div className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center px-6 pt-24 text-center">
        <BrandMark className="hero-rise w-14 text-olive-soft md:w-[4.5rem]" />
        <p
          className="hero-rise mt-6 flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-cream/90"
          style={{ animationDelay: "150ms" }}
        >
          <span className="h-px w-8 bg-olive-soft" />
          Limecoats · Luxury Lime Finishes
          <span className="h-px w-8 bg-olive-soft" />
        </p>
        <h1
          className="hero-rise mt-7 max-w-[16ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-light leading-[1.02] tracking-[-0.01em]"
          style={{ animationDelay: "300ms" }}
        >
          Walls that <em className="font-light text-olive-soft">breathe</em>, and age beautifully.
        </h1>
        <p
          className="hero-rise mt-6 max-w-md text-sm leading-[1.2] text-cream/85 md:text-base"
          style={{ animationDelay: "450ms" }}
        >
          Premium lime plaster and natural surfaces, made in Mumbai and applied across India.
        </p>
        <CornerButton
          size="compact"
          href="#finishes"
          className="hero-rise mt-9"
          style={{ animationDelay: "600ms" }}
        >
          See the finishes
        </CornerButton>
      </div>

      <ul
        className="hero-rise mx-auto flex w-full max-w-[100rem] flex-wrap justify-center gap-x-10 gap-y-2 border-t border-cream/20 px-6 py-6 text-[0.66rem] uppercase tracking-[0.26em] text-cream/80 md:px-12"
        style={{ animationDelay: "750ms" }}
      >
        {facts.map((fact) => (
          <li key={fact} className="flex items-center gap-3">
            <span className="h-1 w-1 rotate-45 bg-olive-soft" />
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
