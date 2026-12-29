import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import drag1 from "@/assets/textures/Drag/drag (1).jpg";
import colourwash2 from "@/assets/textures/ColourWash/colourwash (2).jpg";
import drag2 from "@/assets/textures/Drag/drag (2).jpg";
import colourwash1 from "@/assets/textures/ColourWash/colourwash.jpg";
import { artisans, type Artisan } from "@/lib/site-content";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { SectionLabel } from "./Brand";
import { CornerArt } from "./CornerArt";
import { Reveal } from "./Reveal";

const placeholderTextures = [drag1, colourwash2, drag2, colourwash1];
const FRAME_OFFSET = 10;
const INNER_RADIUS = 16; // image corner radius (frame is 10px larger: 26)
const FRAME_RADIUS = INNER_RADIUS + FRAME_OFFSET; // 26
const STROKE_WIDTH = 1.25;

/** Build an exact SVG outline path matching the offset arch or inverted arch. */
function buildArchPath(ow: number, oh: number, inverted: boolean): string {
  const s = STROKE_WIDTH / 2 + 0.25;
  const l = s;
  const t = s;
  const r = ow - s;
  const b = oh - s;
  const w = Math.max(1, r - l);
  const h = Math.max(1, b - t);
  const R = Math.min(w / 2, h);
  const rc = Math.min(FRAME_RADIUS, w / 2, h - R);

  if (!inverted) {
    return [
      `M ${l} ${b - rc}`,
      `L ${l} ${t + R}`,
      `A ${R} ${R} 0 0 1 ${r} ${t + R}`,
      `L ${r} ${b - rc}`,
      `A ${rc} ${rc} 0 0 1 ${r - rc} ${b}`,
      `L ${l + rc} ${b}`,
      `A ${rc} ${rc} 0 0 1 ${l} ${b - rc}`,
      "Z",
    ].join(" ");
  }

  return [
    `M ${l} ${t + rc}`,
    `A ${rc} ${rc} 0 0 1 ${l + rc} ${t}`,
    `L ${r - rc} ${t}`,
    `A ${rc} ${rc} 0 0 1 ${r} ${t + rc}`,
    `L ${r} ${b - R}`,
    `A ${R} ${R} 0 0 1 ${l} ${b - R}`,
    `L ${l} ${t + rc}`,
    "Z",
  ].join(" ");
}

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
        setBox({
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inverted = index % 2 === 1;
  const shapeClass = inverted
    ? "rounded-t-[16px] rounded-b-full"
    : "rounded-t-full rounded-b-[16px]";
  const staggerClass = inverted ? "lg:mt-12" : "";
  const driftPx = inverted ? -12 : 12;
  const wipeDelay = `${index * 120}ms`;
  const frameDelay = `${index * 120 + 700}ms`;
  const mediaSrc =
    artisan.image ?? placeholderTextures[index % placeholderTextures.length];

  const ow = box.w + FRAME_OFFSET * 2;
  const oh = box.h + FRAME_OFFSET * 2;
  const outlinePath = buildArchPath(ow, oh, inverted);

  return (
    <article
      className={`min-w-0 px-1 ${staggerClass}`}
      style={
        {
          transform: `translate3d(0, calc(var(--p, 0) * ${driftPx}px), 0)`,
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
          {/* Thin olive outline offset 10px outside the portrait shape */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${ow} ${oh}`}
            fill="none"
            className={`pointer-events-none absolute -inset-[10px] h-[calc(100%+20px)] w-[calc(100%+20px)] transition-opacity duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${
              isOpen
                ? "opacity-100"
                : "opacity-55 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100"
            }`}
          >
            <path
              d={outlinePath}
              pathLength={1}
              className="stroke-olive motion-reduce:transition-none"
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={1}
              strokeDashoffset={revealed ? 0 : 1}
              style={{
                transition: `stroke-dashoffset 850ms var(--ease-out-soft) ${frameDelay}`,
              }}
            />
          </svg>

          {/* Clipped portrait with bottom-to-top wipe reveal */}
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
            {/* Reveal scale settle wrapper (kept separate from hover zoom) */}
            <div
              className={`h-full w-full overflow-hidden motion-reduce:transition-none ${shapeClass}`}
              style={{
                transform: revealed ? "scale(1)" : "scale(1.15)",
                transition: `transform 900ms var(--ease-out-soft) ${wipeDelay}`,
                willChange: "transform",
              }}
            >
              <img
                src={mediaSrc}
                alt={
                  artisan.image
                    ? `${artisan.name}, ${artisan.role}`
                    : ""
                }
                loading="eager"
                decoding="async"
                className={`h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] motion-reduce:transform-none motion-reduce:transition-none ${shapeClass} ${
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

      <div className="mt-7 text-center">
        <h3 className="font-display text-2xl font-light leading-tight text-foreground">
          {artisan.name}
        </h3>
        <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
          {artisan.role}
        </p>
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
      setRevealed(true);
      return;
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
      {/* Clean bg-background top edge matching HowWeWork's bottom fade (from-background) */}
      {/*
      BACKUP: previous blend (dual h-20 fades from-sand)
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-20 bg-gradient-to-b from-sand to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-sand to-transparent"
      />
      */}

      <div className="relative z-10 mx-auto max-w-[88rem] px-6 md:px-12">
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

        <div
          ref={scrollRef}
          className="relative mt-12 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-6"
        >
          {/* Two brushed CornerArt accents framing the entire grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 -top-3 z-0 sm:-left-2 sm:-top-2"
            style={{
              transform: "translate3d(0, calc(var(--p, 0) * -14px), 0)",
              willChange: "transform",
            }}
          >
            <CornerArt className="left-0 top-0 h-[56px] w-[56px] sm:h-[90px] sm:w-[90px]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -right-3 z-0 sm:-bottom-2 sm:-right-2"
            style={{
              transform: "translate3d(0, calc(var(--p, 0) * 14px), 0)",
              willChange: "transform",
            }}
          >
            <CornerArt className="bottom-0 right-0 h-[56px] w-[56px] rotate-180 sm:h-[90px] sm:w-[90px]" />
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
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
