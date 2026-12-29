"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { projects } from "@/lib/site-content";
import { Lightbox } from "@/components/site/Lightbox";

const css = `
.tc-track { display: flex; width: max-content; animation: tc-slide var(--tc-time) linear infinite; }
.tc-wrap:hover .tc-track, .tc-wrap:focus-within .tc-track, .tc-wrap:active .tc-track, .tc-wrap.tc-paused .tc-track { animation-play-state: paused; }
@keyframes tc-slide { to { transform: translateX(-50%); } }
.tc-card { --w: 320px; --o: 80px; width: var(--w); height: 200px; margin-left: calc(var(--o) * -1); flex: none; position: relative; overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--o));
  mask-image: linear-gradient(to right, transparent, #000 var(--o)); }
.tc-card:focus-visible { box-shadow: inset 0 0 0 3px #b3ad6b; }
@media (max-width: 640px) { .tc-card { --w: 240px; --o: 56px; height: 160px; } }
@media (prefers-reduced-motion: reduce) {
  .tc-wrap { overflow-x: auto; }
  .tc-track { animation: none; }
  .tc-copy { display: none; }
}
`;

export function TrustedCarousel() {
  const [open, setOpen] = useState<(typeof projects)[number] | null>(null);
  const items = projects.filter((p) => p.images.length > 0);
  if (!items.length) return null;

  // Repeat short lists so one half is always wider than the screen.
  const half = Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat();

  return (
    <section aria-label="Trusted by" className="bg-background pt-6 md:pt-8">
      <style>{css}</style>
      <div className="mb-8 text-center">
        <p className="text-[0.7rem] uppercase tracking-[0.32em] text-olive-deep">Trusted by</p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3vw,2.5rem)] font-light">
          Spaces we have <em className="text-olive-deep">finished</em>
        </h2>
      </div>
      <div className={`tc-wrap overflow-hidden ${open ? "tc-paused" : ""}`}>
        <div className="tc-track" style={{ "--tc-time": `${half.length * 5}s` } as CSSProperties}>
          {[...half, ...half].map((p, i) => {
            const copy = i >= items.length;
            return (
              <figure
                key={i}
                role="button"
                tabIndex={copy ? -1 : 0}
                aria-hidden={copy || undefined}
                aria-label={copy ? undefined : `View ${p.title} gallery`}
                onClick={() => setOpen(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpen(p);
                  }
                }}
                className={`tc-card group cursor-pointer outline-none ${copy ? "tc-copy" : ""}`}
              >
                <Image
                  src={p.images[0] ?? ""}
                  alt={copy ? "" : p.title}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  quality={80}
                  decoding="async"
                  className="object-cover"
                />
                <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/70 px-20 text-center text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 max-sm:px-14">
                  <span className="font-display text-2xl leading-tight">{p.title}</span>
                  {p.info && (
                    <span className="text-[0.65rem] uppercase tracking-[0.2em]">{p.info}</span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      {open && (
        <Lightbox
          item={{
            title: open.title,
            info: open.info,
            images: open.images,
          }}
          onClose={() => setOpen(null)}
          label="gallery"
          cta="Like this work?"
        />
      )}
    </section>
  );
}
