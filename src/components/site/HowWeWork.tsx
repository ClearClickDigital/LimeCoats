import { useEffect, useRef, useState } from "react";
import texture from "@/assets/about_us_2.png";
import { Reveal } from "./Reveal";

type Step = { title: string; text: string };

const steps: Step[] = [
  { title: "Consult", text: "We see the space and discuss the look." },
  { title: "Sample", text: "You approve a finish and colour." },
  { title: "Prepare", text: "The wall is checked and primed." },
  { title: "Apply", text: "Artisans build the finish in layers." },
  { title: "Aftercare", text: "We guide you on upkeep." },
];

const css = `
/* The single flowing dotted connector */
.hww-connector {
  fill: none;
  stroke: #807933;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 0 11;
  animation: hww-flow 0.8s linear infinite;
}
@keyframes hww-flow {
  to { stroke-dashoffset: -11; }
}
@media (prefers-reduced-motion: reduce) {
  .hww-connector { animation: none; }
}
/* Bubble hover scale (layout-stable: transform only) */
.hww-bubble {
  transition: transform 300ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
.group:hover .hww-bubble,
.group:focus-within .hww-bubble {
  transform: scale(1.2);
}
/* Entrance: bubble pop-in and text fade-up with blur (unchanged behaviour) */
.hww-node {
  animation: hww-pop 600ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}
@keyframes hww-pop {
  0% { opacity: 0; transform: scale(0.4); }
  60% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 1; transform: scale(1); }
}
.hww-text {
  animation: hww-text 700ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}
@keyframes hww-text {
  0% { opacity: 0; transform: translateY(10px); filter: blur(6px); }
  100% { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@media (prefers-reduced-motion: reduce) {
  .hww-connector { animation: none; }
  .hww-node, .hww-text { animation: none; }
  .hww-bubble { transition: none; }
  .group:hover .hww-bubble,
  .group:focus-within .hww-bubble { transform: none; }
}
`;

export function HowWeWork() {
  const gridRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [nodes, setNodes] = useState<{ x: number; y: number }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => setIsDesktop(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  // Measure bubble centres and grid size so the path passes through every centre.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const gr = grid.getBoundingClientRect();
      setSize({ w: Math.round(gr.width), h: Math.round(gr.height) });
      const pts = bubbleRefs.current
        .filter(Boolean)
        .map((n) => {
          const r = n!.getBoundingClientRect();
          return { x: r.left - gr.left + r.width / 2, y: r.top - gr.top + r.height / 2 };
        });
      setNodes(pts);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isDesktop]);

  const pathD = (() => {
    if (nodes.length < 2) return "";
    // Smooth (Catmull-Rom -> Bezier) wave through the measured bubble centres.
    const pts = nodes;
    let p = `M ${pts[0]!.x} ${pts[0]!.y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i]!;
      const p1 = pts[i + 1]!;
      const p2 = pts[i + 2] ?? p1;
      const p3 = pts[i + 3] ?? p2;
      const c1x = p0.x + (p1.x - p0.x) / 6;
      const c1y = p0.y + (p1.y - p0.y) / 6;
      const c2x = p1.x - (p2.x - p1.x) / 6;
      const c2y = p1.y - (p2.y - p1.y) / 6;
      p += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p1.x} ${p1.y}`;
    }
    return p;
  })();

  const showLine = isDesktop && nodes.length === steps.length && pathD !== "";

  return (
    <section className="relative overflow-hidden bg-cover bg-center pt-16 pb-40 md:pt-20 md:pb-44 bg-[#07204f]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${texture})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#07204f]/60 [mask-image:linear-gradient(to_bottom,#000_0%,#000_75%,transparent_100%)]"
      />
      <style>{css}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-sand to-transparent"
      />
      {/* Bottom blend into "The people" (bg-background), matching the home-page pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[88rem] px-6 md:px-12">
        <Reveal className="text-center">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-soft">
            How we work
          </p>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-tight text-cream">
            From first visit to <em className="italic text-olive-soft">final coat</em>
          </h2>
        </Reveal>

        <div ref={gridRef} className="relative mt-20 lg:mt-24">
          {/* One continuous dotted line behind the bubbles (desktop, 5 across) */}
          {showLine ? (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${size.w} ${size.h}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              <path className="hww-connector" d={pathD} vectorEffect="non-scaling-stroke" />
            </svg>
          ) : null}

          {/* Vertical line when stacked/wrapped (single column) */}
          {!isDesktop ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-16 bottom-16 w-px overflow-hidden lg:hidden"
            >
              <div className="h-full w-px bg-olive-soft/50" />
            </div>
          ) : null}

          <ol className="relative z-10 grid grid-cols-1 gap-10 pl-8 sm:grid-cols-2 sm:pl-10 lg:grid-cols-5 lg:pl-0">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex justify-center">
                <div className="group relative flex w-full flex-col items-center rounded-t-full rounded-b-2xl px-5 pb-6 pt-16 text-center">
                  <div
                    ref={(el) => {
                      bubbleRefs.current[i] = el;
                    }}
                    className={`hww-bubble hww-node absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-olive-soft bg-cream text-[0.7rem] font-medium leading-none text-olive-deep ${reduced ? "" : ""}`}
                    style={{ animationDelay: `${i * 160}ms` }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className={reduced ? "" : "hww-text"}
                    style={{ animationDelay: `${160 + i * 160}ms` }}
                  >
                    <h3 className="font-display text-2xl leading-tight text-cream">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/80">
                      {step.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}