"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "./Reveal";

type Step = {
  title: string;
  text: string;
  image: string;
};

const steps: Step[] = [
  {
    title: "Consult",
    text: "We see the space and discuss the look.",
    image: "/assets/projects/project-1.webp",
  },
  {
    title: "Sample",
    text: "You approve a finish and colour.",
    image: "/assets/projects/project-2.webp",
  },
  {
    title: "Apply",
    text: "We prepare the wall, then our artisans build the finish in layers.",
    image: "/assets/projects/project-3.webp",
  },
  {
    title: "Aftercare",
    text: "We guide you on upkeep.",
    image: "/assets/projects/project-4.webp",
  },
];

const css = `
.hww-card {
  position: relative;
  overflow: hidden;
  border-radius: 0.75rem;
  aspect-ratio: 3 / 4;
}
.hww-card .hww-img {
  transform: scale(1);
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-card:hover .hww-img,
.hww-card:focus-within .hww-img,
.hww-card.is-open .hww-img {
  transform: scale(1.05);
}
/* rest: soft black gradient at the bottom for readability */
.hww-rest {
  background: linear-gradient(
    to top,
    rgb(0 0 0 / 0.55) 0%,
    rgb(0 0 0 / 0.2) 30%,
    transparent 55%
  );
}
/* hover/tapped: lighter black overlay (fades in; rest gradient fades out) */
.hww-overlay {
  background: rgb(0 0 0 / 0.4);
  opacity: 0;
  transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-rest {
  transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-card:hover .hww-rest,
.hww-card:focus-within .hww-rest,
.hww-card.is-open .hww-rest {
  opacity: 0;
}
.hww-card:hover .hww-overlay,
.hww-card:focus-within .hww-overlay,
.hww-card.is-open .hww-overlay {
  opacity: 1;
}
/* Text block: always visible, sits near the bottom at rest and dead-centres on hover/focus/tapped */
.hww-copy {
  position: absolute;
  inset-x-0 px-6 text-center z-10;
  bottom: 2rem;
  transform: translateY(0);
  transition:
    bottom 600ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-copy-title,
.hww-copy-desc {
  text-shadow: 0 1px 8px rgb(0 0 0 / 0.6);
}
.hww-copy-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-copy-grid > div {
  overflow: hidden;
}
.hww-text {
  opacity: 0;
  transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.hww-card:hover .hww-copy,
.hww-card:focus-within .hww-copy,
.hww-card.is-open .hww-copy {
  bottom: 50%;
  transform: translateY(50%);
}
.hww-card:hover .hww-copy-grid,
.hww-card:focus-within .hww-copy-grid,
.hww-card.is-open .hww-copy-grid {
  grid-template-rows: 1fr;
}
.hww-card:hover .hww-text,
.hww-card:focus-within .hww-text,
.hww-card.is-open .hww-text {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .hww-card .hww-img,
  .hww-rest,
  .hww-overlay,
  .hww-copy,
  .hww-copy-grid,
  .hww-text {
    transition: none;
  }
  .hww-card:hover .hww-img,
  .hww-card:focus-within .hww-img,
  .hww-card.is-open .hww-img {
    transform: none;
  }
}
`;

export function HowWeWork() {
  const [touchOpen, setTouchOpen] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-cover bg-center py-16 md:py-20 bg-[#07204f]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/textures/DecorativeSilk/03.webp)" }}
      />
      <style>{css}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-sand to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[88rem] px-6 md:px-12">
        <Reveal className="text-center">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-deep">
            How we work
          </p>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-tight text-foreground">
            From first visit to <em className="italic text-olive-deep">final coat</em>
          </h2>
        </Reveal>

        <ol className="mx-auto mt-14 grid max-w-[16rem] grid-cols-1 gap-4 sm:max-w-xl sm:grid-cols-2 lg:max-w-[52rem] lg:grid-cols-4">
          {steps.map((step, i) => {
            const active = touchOpen === i;
            return (
              <li key={step.title}>
                <div
                  role="group"
                  tabIndex={0}
                  aria-label={`${step.title}: ${step.text}`}
                  className={`hww-card group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-olive-soft focus-visible:ring-offset-2 focus-visible:ring-offset-[#07204f]${active ? " is-open" : ""}`}
                  onClick={() =>
                    setTouchOpen((prev) => (prev === i ? null : i))
                  }
                >
                  <Image
                    src={step.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                    className="hww-img object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="hww-rest pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
                  />
                  <div
                    aria-hidden="true"
                    className="hww-overlay pointer-events-none absolute inset-0"
                  />
                  <div className="hww-copy absolute inset-x-0 px-6 text-center z-10 pointer-events-none">
                    <h3 className="hww-copy-title font-display text-xl leading-tight text-cream">
                      {step.title}
                    </h3>
                    <div className="hww-copy-grid">
                      <div>
                        <p className="hww-copy-desc hww-text mt-2 text-xs leading-relaxed text-cream/90">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}