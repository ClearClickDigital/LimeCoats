import { benefits, type BenefitKey } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";

type ExtraKey = "toxinFree" | "mineral" | "antibacterial" | "organic";

const extraBenefits: { key: ExtraKey; title: string; text: string }[] = [
  {
    key: "toxinFree",
    title: "Toxin-free",
    text: "No added solvents or synthetic binders in pure lime plaster, so there is less to worry about indoors.",
  },
  {
    key: "mineral",
    title: "Mineral-based",
    text: "Made from limestone, burnt and slaked, then blended with sand and mineral aggregates.",
  },
  {
    key: "antibacterial",
    title: "Antibacterial",
    text: "Fresh lime is highly alkaline, which discourages bacteria and mould on the wall surface.",
  },
  {
    key: "organic",
    title: "Organic",
    text: "A natural finish that can be tempered with plant fibres and traditional organic additives.",
  },
];

const allBenefits: {
  key: BenefitKey | ExtraKey;
  title: string;
  text: string;
}[] = [...benefits, ...extraBenefits];

/* Animations for the four new drawings. Transforms are relative to each shape's own box. */
const motionCss = `
  .bx { transform-box: fill-box; transform-origin: center; }
  .bx-draw { stroke-dasharray: 1; animation: bx-draw 4s ease-in-out infinite; }
  .bx-twinkle { animation: bx-twinkle 2.4s ease-in-out infinite; }
  .bx-settle { animation: bx-settle 3.6s ease-in-out infinite; }
  .bx-repel { animation: bx-repel 3.2s ease-in-out infinite; }
  .bx-pulse { animation: bx-twinkle 3.2s ease-in-out infinite; }
  .bx-grow { transform-origin: 50% 100%; animation: bx-grow 4.5s ease-in-out infinite; }
  @keyframes bx-draw { 0% { stroke-dashoffset: 1; } 40%, 100% { stroke-dashoffset: 0; } }
  @keyframes bx-twinkle { 0%, 100% { opacity: .3; transform: scale(.75); } 50% { opacity: 1; transform: scale(1); } }
  @keyframes bx-settle { 0% { opacity: 0; transform: translateY(-14px); } 35%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; } }
  @keyframes bx-repel { 0%, 100% { transform: none; } 50% { transform: translate(var(--dx), var(--dy)); } }
  @keyframes bx-grow { 0% { transform: scale(.2); opacity: 0; } 40%, 85% { transform: scale(1); opacity: 1; } 100% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .bx-draw, .bx-twinkle, .bx-settle, .bx-repel, .bx-pulse, .bx-grow { animation: none; }
  }
`;

const delay = (s: number) => ({ animationDelay: `${s}s` });

/** One line drawing per benefit, showing what the lime is doing in the wall. */
function Diagram({ kind }: { kind: BenefitKey | ExtraKey }) {
  const common = {
    viewBox: "0 0 160 120",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-28 w-auto",
    "aria-hidden": true,
  };

  if (kind === "toxinFree") {
    // A clean drop, ticked off, with sparkles
    return (
      <svg {...common}>
        <path
          className="text-olive-soft"
          stroke="currentColor"
          d="M80 14 C 80 14, 48 52, 48 74 A32 32 0 0 0 112 74 C 112 52, 80 14, 80 14 Z"
        />
        <path className="bx-draw" pathLength={1} d="M66 76 L76 86 L96 64" />
        {[
          [32, 36],
          [128, 46],
          [122, 100],
        ].map(([x, y], i) => (
          <path
            key={x}
            className="bx bx-twinkle"
            style={delay(i * 0.7)}
            d={`M${x} ${y - 8} Q${x} ${y} ${x + 8} ${y} Q${x} ${y} ${x} ${y + 8} Q${x} ${y} ${x - 8} ${y} Q${x} ${y} ${x} ${y - 8}Z`}
          />
        ))}
      </svg>
    );
  }
  if (kind === "mineral") {
    // Stones settling into layers
    return (
      <svg {...common}>
        <path d="M20 104 H140" />
        <path className="bx bx-settle" d="M34 104 L42 82 L68 78 L78 104 Z" />
        <path
          className="bx bx-settle"
          style={delay(0.3)}
          d="M82 104 L90 76 L116 82 L126 104 Z"
        />
        <path
          className="bx bx-settle text-olive-soft"
          stroke="currentColor"
          style={delay(0.7)}
          d="M56 76 L68 48 L90 44 L104 74 L80 78 Z"
        />
        <path
          className="bx bx-settle"
          style={delay(1.1)}
          d="M70 42 L80 20 L94 40 Z"
        />
      </svg>
    );
  }
  if (kind === "antibacterial") {
    // Microbes pushed away from the lime surface
    const microbes = [
      { x: 36, y: 34, dx: -10, dy: -8 },
      { x: 124, y: 36, dx: 10, dy: -8 },
      { x: 34, y: 88, dx: -10, dy: 6 },
      { x: 126, y: 86, dx: 10, dy: 6 },
    ];
    return (
      <svg {...common}>
        <circle
          cx="80"
          cy="60"
          r="28"
          className="text-olive-soft"
          stroke="currentColor"
        />
        <circle cx="80" cy="60" r="36" opacity="0.5" className="bx bx-pulse" />
        <text
          x="80"
          y="64"
          textAnchor="middle"
          fontSize="11"
          stroke="none"
          fill="currentColor"
          letterSpacing="2"
        >
          pH
        </text>
        {microbes.map(({ x, y, dx, dy }, i) => (
          <g
            key={i}
            className="bx-repel"
            style={
              {
                "--dx": `${dx}px`,
                "--dy": `${dy}px`,
                ...delay(i * 0.2),
              } as React.CSSProperties
            }
          >
            <circle cx={x} cy={y} r="6" />
            <path
              d={`M${x} ${y - 10} V${y - 6} M${x} ${y + 6} V${y + 10} M${x - 10} ${y} H${x - 6} M${x + 6} ${y} H${x + 10}`}
            />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "organic") {
    // A sprout coming up from the soil
    return (
      <svg {...common}>
        <path d="M28 100 H132" />
        <path d="M58 100 C 64 86, 96 86, 102 100" opacity="0.5" />
        <path
          className="bx-draw"
          pathLength={1}
          d="M80 90 C 78 72, 84 58, 80 40"
        />
        <path
          className="bx bx-grow text-olive-soft"
          stroke="currentColor"
          style={{ ...delay(0.8), transformOrigin: "100% 100%" }}
          d="M80 62 C 62 66, 48 54, 46 40 C 64 38, 78 46, 80 62 Z"
        />
        <path
          className="bx bx-grow text-olive-soft"
          stroke="currentColor"
          style={{ ...delay(1.2), transformOrigin: "0% 100%" }}
          d="M81 46 C 82 28, 96 18, 114 20 C 112 38, 100 48, 81 46 Z"
        />
      </svg>
    );
  }
  if (kind === "breathable") {
    return (
      <svg {...common}>
        <rect
          x="62"
          y="8"
          width="36"
          height="104"
          className="text-olive-soft"
          stroke="currentColor"
        />
        {[22, 40, 58, 76, 94].map((y) => (
          <path
            key={y}
            d={`M62 ${y + 10} L98 ${y - 8}`}
            className="text-olive-soft"
            stroke="currentColor"
            opacity="0.45"
          />
        ))}
        {[34, 60, 86].map((y) => (
          <g key={y}>
            <path
              className="vapour"
              d={`M8 ${y} C 30 ${y - 12}, 46 ${y + 12}, 68 ${y} S 110 ${y - 12}, 140 ${y}`}
            />
            <path d={`M134 ${y - 5} L141 ${y} L134 ${y + 5}`} />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "eco") {
    return (
      <svg {...common}>
        <path d="M20 96 H140" />
        <rect
          x="46"
          y="62"
          width="68"
          height="34"
          className="text-olive-soft"
          stroke="currentColor"
        />
        <path d="M38 30 C 38 10, 122 10, 122 30" />
        <path className="vapour" d="M122 30 V54" />
        <path d="M116 49 L122 56 L128 49" />
        <path className="vapour" d="M38 56 V30" />
        <path d="M32 36 L38 29 L44 36" />
        <text
          x="80"
          y="83"
          textAnchor="middle"
          fontSize="11"
          stroke="none"
          fill="currentColor"
          letterSpacing="2"
        >
          CO₂
        </text>
      </svg>
    );
  }
  if (kind === "lasting") {
    return (
      <svg {...common}>
        <path d="M14 14 H146" />
        <path d="M14 106 H146" />
        <path
          className="text-olive-soft vapour"
          stroke="currentColor"
          d="M14 58 L30 46 L46 64 L62 44 L78 66 L94 46 L110 64 L126 48 L146 60"
        />
        {[30, 62, 94, 126].map((x) => (
          <path key={x} d={`M${x} 22 V40`} opacity="0.5" />
        ))}
        {[46, 78, 110].map((x) => (
          <path key={x} d={`M${x} 76 V98`} opacity="0.5" />
        ))}
        <text
          x="16"
          y="30"
          fontSize="8"
          stroke="none"
          fill="currentColor"
          letterSpacing="2"
        >
          LIME
        </text>
        <text
          x="16"
          y="98"
          fontSize="8"
          stroke="none"
          fill="currentColor"
          letterSpacing="2"
        >
          WALL
        </text>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <ellipse
        cx="80"
        cy="60"
        rx="30"
        ry="46"
        className="text-olive-soft vapour"
        stroke="currentColor"
      />
      <ellipse cx="80" cy="60" rx="17" ry="33" opacity="0.5" />
      <path d="M20 60 H44 M116 60 H140" opacity="0.5" />
      <text
        x="80"
        y="64"
        textAnchor="middle"
        fontSize="10"
        stroke="none"
        fill="currentColor"
        letterSpacing="3"
      >
        VOC
      </text>
    </svg>
  );
}

export function Benefits() {
  return (
    <section
      id="benefits"
      className="bg-primary py-24 text-primary-foreground md:py-36"
    >
      <style>{motionCss}</style>
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <div className="text-olive-soft">
            <SectionLabel index="02">Why lime plaster</SectionLabel>
          </div>
          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
            <h2 className="font-display text-[clamp(2rem,6vw,5rem)] font-light leading-[0.9] tracking-[-0.02em]">
              Breathe better,
              <br />
              <em className="text-olive-soft md:pl-[1.6em]">build smarter.</em>
            </h2>
            <p className="text-base italic text-cream/75 leading-none md:max-w-[34ch] text-right md:text-left">
              Lime plaster has been used for thousands of years, from ancient
              Roman aqueducts to Renaissance frescoes. Unlike synthetic paints,
              lime absorbs CO₂ as it cures and is naturally antibacterial,
              breathable, and free of VOCs — the healthiest choice for your home
              and the planet.
            </p>
          </div>
        </Reveal>

        <ol className="mt-20 grid border-t border-cream/20 md:mt-28 md:grid-cols-2 xl:grid-cols-4">
          {allBenefits.map((benefit, i) => (
            <li
              key={benefit.key}
              className={[
                "border-b border-cream/20 py-10",
                i % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8",
                i % 4 > 0 ? "xl:pl-8" : "",
                i % 4 < 3 ? "xl:border-r xl:pr-8" : "xl:border-r-0 xl:pr-0",
                i >= allBenefits.length - 4 ? "xl:border-b-0" : "",
              ].join(" ")}
            >
              <Reveal delay={(i % 4) * 110}>
                <div className="flex items-start justify-between">
                  <Diagram kind={benefit.key} />
                  <span className="font-display text-lg italic text-cream/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-4xl font-light italic">
                  {benefit.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-[1.8] text-cream/75">
                  {benefit.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
