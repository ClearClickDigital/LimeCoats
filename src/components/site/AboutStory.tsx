"use client";

import Image from "next/image";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { CornerButton } from "./CornerButton";
import { CornerArt } from "./CornerArt";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";

// Optimised copies of the original imports from src/assets:
// hero-lime-room.jpg, about_us_2.png and textures/Drag/drag (1).jpg.
const heroLimeRoom = "/assets/hero-lime-room.webp";
const aboutUs2 = "/assets/about-us-2.webp";
const dragTexture = "/assets/textures/Drag/01.webp";

/**
 * Applies a scroll-linked transform using the `--p` progress value written by
 * useScrollProgress. Transforms only; reduced-motion is handled by the hook
 * (which skips writing --p, so the base transform is left alone).
 */
/** A bare number is a pixel offset: "-30" -> "-30px" (calc() needs a unit). */
const asLength = (value: string) => (/^-?\d+(\.\d+)?$/.test(value) ? `${value}px` : value);

function ScrollMove({
  translate,
  rotate,
  className,
  children,
}: {
  translate?: string;
  rotate?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const transform =
    `translateY(calc(var(--p, 0) * ${asLength(translate ?? "0px")}))` +
    (rotate ? ` rotate(calc(var(--p, 0) * ${rotate}))` : "");
  return (
    <div
      className={className}
      style={{ transform, willChange: "transform" } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function AboutStory() {
  const ref = useScrollProgress<HTMLDivElement>();

  return (
    <section className="bg-background py-12 md:py-16">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <div className="mx-auto max-w-[88rem] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
          {/* Image side: left on lg, first (stacked) below lg */}
          <Reveal>
            <div ref={ref} className="relative mx-auto w-full max-w-2xl p-7">
              <div className="grid grid-cols-2 gap-4">
                {/* Left column: tall arch, moves up ~30px */}
                <ScrollMove translate="-30">
                  <div className="relative aspect-[1/2] overflow-hidden rounded-t-full rounded-b-xl">
                    <Image
                      src={heroLimeRoom}
                      alt="A lime-plaster interior"
                      fill
                      sizes="(min-width: 1024px) 19rem, 44vw"
                      quality={82}
                      loading="lazy"
                      decoding="async"
                      className="object-cover"
                    />
                  </div>
                </ScrollMove>

                {/* Right column: inverted arch pushed down, circle below */}
                <div>
                  <div className="mt-14">
                    <ScrollMove translate="30">
                      <div className="relative aspect-[2/3] overflow-hidden rounded-t-xl rounded-b-full">
                        <Image
                          src={aboutUs2}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 19rem, 44vw"
                          quality={82}
                          loading="lazy"
                          decoding="async"
                          className="object-cover"
                        />
                      </div>
                    </ScrollMove>
                  </div>
                  <ScrollMove rotate="45deg">
                    <div className="relative mx-auto mt-6 aspect-square w-[44%]">
                      <div className="absolute inset-0 overflow-hidden rounded-full">
                        <Image
                          src={dragTexture}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 9rem, 20vw"
                          quality={75}
                          loading="lazy"
                          decoding="async"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </ScrollMove>
                </div>
              </div>

              {/* Brushed corner frames ~110px (64px mobile), facing outwards */}
              <CornerArt className="left-0 top-0 h-28 w-[110px] max-[480px]:h-16 max-[480px]:w-16" />
              <CornerArt className="bottom-0 right-0 h-28 w-[110px] rotate-180 max-[480px]:h-16 max-[480px]:w-16" />
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal>
            <div>
              <div className="text-olive-deep">
                <SectionLabel index="">Who we are</SectionLabel>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]">
                Walls that do more <em className="whitespace-nowrap text-olive-deep">than stand</em>
              </h2>
              <p className="mt-6 text-base leading-[1.2] text-muted-foreground">
                The Organic Paint LLP, the company behind Limecoats, brings together artisans,
                architects and eco-conscious designers. We blend traditional lime plastering with
                modern design, for homes, hotels and showrooms.
              </p>
              <p className="mt-4 text-base leading-[1.2] text-muted-foreground">
                Founded to bring the timeless beauty of lime to contemporary spaces, we work closely
                with every client. From the first sample to the final coat, each surface is shaped
                around the room, its light and the way you live in it.
              </p>

              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div className="border-t border-olive pt-3">
                  <h3 className="font-display text-xl leading-tight">Our mission</h3>
                  <p className="mt-2 text-sm leading-[1.2] text-muted-foreground">
                    To make sustainable luxury accessible. We believe choosing natural, low-impact
                    materials should never mean compromising on how a space looks or how long it
                    lasts.
                  </p>
                </div>
                <div className="border-t border-olive pt-3">
                  <h3 className="font-display text-xl leading-tight">Our craft</h3>
                  <p className="mt-2 text-sm leading-[1.2] text-muted-foreground">
                    Every finish is applied by hand using European-grade lime and natural mineral
                    pigments, creating a breathable surface that develops a patina over time.
                  </p>
                </div>
              </div>

              <CornerButton size="compact" href="#contact" className="mt-7">
                Book a visit
              </CornerButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
