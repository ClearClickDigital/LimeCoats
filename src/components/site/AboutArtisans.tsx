"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { artisans, type Artisan } from "@/lib/site-content";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { SectionLabel } from "./Brand";
import { Reveal } from "./Reveal";

// Optimised copies of the original placeholder textures from src/assets/textures:
// Drag/drag (1).jpg, ColourWash/colourwash (2).jpg, Drag/drag (2).jpg,
// ColourWash/colourwash.jpg.
const placeholderTextures = [
  "/assets/textures/Drag/01.webp",
  "/assets/textures/ColourWash/01.webp",
  "/assets/textures/Drag/02.webp",
  "/assets/textures/ColourWash/02.webp",
];
const INNER_RADIUS = 16; // image corner radius
const STROKE_WIDTH = 1.25;

function Silhouette() {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      className="h-[58%] w-auto max-w-[70%] text-foreground/65"
    >
      <circle
        cx="60"
        cy="44"
        r="21"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M20 132C20 100 37 80 60 80C83 80 100 100 100 132"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArtisanCard({
  artisan,
  index,
  revealed,
  isOpen,
  onToggle,
}: {
  artisan: Artisan;
  index: number;
  revealed: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 320, h: 420 });

  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBox({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inverted = index === 1 || index === 2;
  const shapeClass = inverted
    ? "rounded-t-[16px] rounded-b-full"
    : "rounded-t-full rounded-b-[16px]";
  const staggerClass = inverted ? "lg:mt-12" : "";
  const wipeDelay = `${index * 120}ms`;
  const mediaSrc =
    artisan.image ??
    placeholderTextures[index % placeholderTextures.length] ??
    placeholderTextures[0]!;

  return (
    <article
      className={`min-w-0 px-1 ${staggerClass}`}
      style={
        {
          transform: `translate3d(0, calc(var(--p, 0) * ${inverted ? -12 : 12}px), 0)`,
          willChange: "transform",
        } as CSSProperties
      }
    >
      <div className="relative">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={`${artisan.name}, ${artisan.role}. ${isOpen ? "Hide" : "Show"} introduction.`}
          className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-[14px] focus-visible:ring-offset-background"
        >
          {/* Clipped portrait with bottom-to-top wipe reveal (no SVG outline) */}
          <div
            ref={frameRef}
            className={`relative aspect-[3/4] w-full overflow-hidden bg-sand/60 motion-reduce:transition-none ${shapeClass}`}
            style={{
              clipPath: (() => {
                const radii = inverted
                  ? `${INNER_RADIUS}px ${INNER_RADIUS}px 9999px 9999px`
                  : `9999px 9999px ${INNER_RADIUS}px ${INNER_RADIUS}px`;
                return revealed
                  ? `inset(0% 0% 0% 0% round ${radii})`
                  : `inset(100% 0% 0% 0% round ${radii})`;
              })(),
              transition: `clip-path 900ms var(--ease-out-soft) ${wipeDelay}`,
              willChange: "clip-path",
            }}
          >
            <div
              className={`relative h-full w-full overflow-hidden motion-reduce:transition-none ${shapeClass}`}
              style={{
                transform: revealed ? "scale(1)" : "scale(1.15)",
                transition: `transform 900ms var(--ease-out-soft) ${wipeDelay}`,
                willChange: "transform",
              }}
            >
              <Image
                src={mediaSrc}
                alt={artisan.image ? `${artisan.name}, ${artisan.role}` : ""}
                fill
                sizes="(min-width: 1024px) 313px, 48vw"
                quality={82}
                loading="eager"
                decoding="async"
                className={`object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] motion-reduce:transform-none motion-reduce:transition-none ${shapeClass} ${
                  isOpen
                    ? "scale-[1.06]"
                    : "[@media(hover:hover)]:group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                }`}
              />
            </div>

            {!artisan.image && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-background/45 px-3 pt-6 pb-8 transition-opacity duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${
                  isOpen
                    ? "opacity-0"
                    : "opacity-100 [@media(hover:hover)]:group-hover:opacity-0 group-focus-visible:opacity-0"
                }`}
              >
                <Silhouette />
                <span className="mt-3 rounded-full border border-foreground/20 bg-background/75 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-foreground/85">
                  Placeholder
                </span>
              </div>
            )}

            {/* Slide-up note panel on hover, keyboard focus, or touch tap */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center bg-background/88 px-4 text-center transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none sm:px-6 ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              }`}
            >
              <p className="max-w-[20ch] text-xs leading-relaxed text-foreground/90 sm:text-sm">
                {artisan.note}
              </p>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-7 flex flex-col items-center text-center">
          <h3 className="font-display text-2xl font-light leading-tight text-foreground">
            {artisan.name}
          </h3>
          <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
            {artisan.role}
          </p>
           {artisan.linkedin ? (
             <a
               href={artisan.linkedin}
               target="_blank"
               rel="noopener noreferrer"
               aria-label={`${artisan.name} on LinkedIn`}
               className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A66C2] text-cream transition-colors hover:bg-[#004182]"
             >
               <svg
                 viewBox="0 0 24 24"
                 width="16"
                 height="16"
                 aria-hidden="true"
                 fill="currentColor"
               >
                 <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
               </svg>
             </a>
           ) : (
             <span
               aria-hidden="true"
               className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A66C2]/40 text-cream/60"
             >
               <svg
                 viewBox="0 0 24 24"
                 width="16"
                 height="16"
                 fill="currentColor"
               >
                 <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
               </svg>
             </span>
           )}
        </div>
    </article>
  );
}

export function AboutArtisans() {
  const scrollRef = useScrollProgress<HTMLDivElement>();
  const [revealed, setRevealed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      const id = window.setTimeout(() => setRevealed(true), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scrollRef]);

  return (
    <section
      id="artisans"
      className="relative overflow-hidden bg-background py-16 text-foreground md:py-20"
    >
      <div className="relative z-10 site-container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center text-olive-deep">
              <SectionLabel index="">The people</SectionLabel>
            </div>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-light leading-tight text-foreground">
              Meet the <em className="text-olive-deep">artisans</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The hands behind every wall we finish.
            </p>
          </div>
        </Reveal>

        <div ref={scrollRef} className="relative mt-12 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6">
          <div className="relative z-10 mx-auto grid w-full grid-cols-2 gap-5 lg:grid-cols-4">
            {artisans.map((artisan, i) => (
              <ArtisanCard
                key={`${artisan.role}-${i}`}
                artisan={artisan}
                index={i}
                revealed={revealed}
                isOpen={openIndex === i}
                onToggle={() =>
                  setOpenIndex((prev) => (prev === i ? null : i))
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}