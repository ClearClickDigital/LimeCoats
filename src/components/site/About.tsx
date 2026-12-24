import { useEffect, useRef, type CSSProperties } from "react";
import aboutImage from "@/assets/about_us_1.png";
import detailImage from "@/assets/about_us_2.png";
import { distinctions } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { CornerButton } from "./CornerButton";
import { SectionLabel } from "./Brand";
import { DistinctionIcon } from "./DistinctionIcons";

/**
 * Sets --p on the element as it crosses the screen:
 * 1 = just entering from below, 0 = centred, -1 = leaving at the top.
 */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const range = (window.innerHeight + rect.height) / 2;
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      const p = Math.max(-1, Math.min(1, offset / range));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

const move = (transform: string): CSSProperties => ({
  transform,
  willChange: "transform",
});

export function About() {
  const collage = useScrollProgress<HTMLDivElement>();

  return (
    <section
      id="about"
      className="relative plaster-grain overflow-hidden bg-background py-24 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-t from-background to-transparent"
      />
      <div className="relative z-10 mx-auto grid max-w-[90rem] items-center gap-20 px-6 md:px-12 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <div
            ref={collage}
            className="relative mx-auto w-full max-w-md pb-20 lg:max-w-xl"
          >
            {/* Main arch */}
            <div
              className="relative aspect-[3/4] w-[76%] overflow-hidden rounded-t-full"
              style={move("translateY(calc(var(--p, 0) * -35px))")}
            >
              <img
                src={aboutImage}
                alt="A lime plaster wall with softly lit arched niches"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={move("scale(1.12) translateY(calc(var(--p, 0) * 4%))")}
              />
            </div>

            {/* Overlapping capsule, moves faster than the arch */}
            <div
              className="absolute bottom-0 right-0 aspect-[3/4] w-[48%] overflow-hidden rounded-full border-[6px] border-background"
              style={move(
                "translate(calc(var(--p, 0) * 30px), calc(var(--p, 0) * 110px))",
              )}
            >
              <img
                src={detailImage}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full origin-[20%_55%] scale-[2.1] object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="max-w-xl">
          <Reveal>
            <div className="text-olive-deep">
              <SectionLabel index="">About our company</SectionLabel>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]">
              The Lime <em className="text-olive-soft">Artisans</em>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-[1.2] text-muted-foreground">
              <p>
                Limecoats is a Mumbai-based company offering premium lime
                plaster and natural surface solutions across India. Our
                mineral-based finishes are breathable, toxin-free, zero VOC and
                environmentally responsible.
              </p>
              <p>
                From Venetian plaster and terrazzo to textured and bespoke
                artisanal surfaces, every wall is designed to age beautifully.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-9">
            <ul className="space-y-5">
              {distinctions.map((item, i) => (
                <li key={item.title} className="flex items-start gap-4">
                  <DistinctionIcon index={i} />
                  <div>
                    <h3 className="font-display text-xl leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-[1.2] text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <CornerButton size="compact" href="#contact" className="mt-10 ml-3">
              Book a visit
            </CornerButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
