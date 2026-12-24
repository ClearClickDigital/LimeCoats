import { benefits, type BenefitKey } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";

/** One line drawing per benefit, showing what the lime is doing in the wall. */
function Diagram({ kind }: { kind: BenefitKey }) {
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

  if (kind === "breathable") {
    return (
      <svg {...common}>
        <rect x="62" y="8" width="36" height="104" className="text-olive-soft" stroke="currentColor" />
        {[22, 40, 58, 76, 94].map((y) => (
          <path key={y} d={`M62 ${y + 10} L98 ${y - 8}`} className="text-olive-soft" stroke="currentColor" opacity="0.45" />
        ))}
        {[34, 60, 86].map((y) => (
          <g key={y}>
            <path className="vapour" d={`M8 ${y} C 30 ${y - 12}, 46 ${y + 12}, 68 ${y} S 110 ${y - 12}, 140 ${y}`} />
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
        <rect x="46" y="62" width="68" height="34" className="text-olive-soft" stroke="currentColor" />
        <path d="M38 30 C 38 10, 122 10, 122 30" />
        <path className="vapour" d="M122 30 V54" />
        <path d="M116 49 L122 56 L128 49" />
        <path className="vapour" d="M38 56 V30" />
        <path d="M32 36 L38 29 L44 36" />
        <text x="80" y="83" textAnchor="middle" fontSize="11" stroke="none" fill="currentColor" letterSpacing="2">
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
          className="text-olive-soft"
          stroke="currentColor"
          d="M14 58 L30 46 L46 64 L62 44 L78 66 L94 46 L110 64 L126 48 L146 60"
        />
        {[30, 62, 94, 126].map((x) => (
          <path key={x} d={`M${x} 22 V40`} opacity="0.5" />
        ))}
        {[46, 78, 110].map((x) => (
          <path key={x} d={`M${x} 76 V98`} opacity="0.5" />
        ))}
        <text x="16" y="30" fontSize="8" stroke="none" fill="currentColor" letterSpacing="2">
          LIME
        </text>
        <text x="16" y="98" fontSize="8" stroke="none" fill="currentColor" letterSpacing="2">
          WALL
        </text>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <ellipse cx="80" cy="60" rx="30" ry="46" className="text-olive-soft" stroke="currentColor" />
      <ellipse cx="80" cy="60" rx="17" ry="33" opacity="0.5" />
      <path d="M20 60 H44 M116 60 H140" opacity="0.5" />
      <text x="80" y="64" textAnchor="middle" fontSize="10" stroke="none" fill="currentColor" letterSpacing="3">
        VOC
      </text>
    </svg>
  );
}

export function Benefits() {
  return (
    <section id="benefits" className="bg-primary py-24 text-primary-foreground md:py-36">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <div className="text-olive-soft">
            <SectionLabel index="02">Why lime plaster</SectionLabel>
          </div>
          <h2 className="mt-10 font-display text-[clamp(3rem,9vw,9.5rem)] font-light leading-[0.9] tracking-[-0.02em]">
            Breathe better,
            <br />
            <em className="text-olive-soft md:pl-[1.6em]">build smarter.</em>
          </h2>
        </Reveal>

        <ol className="mt-20 grid border-t border-cream/20 md:mt-28 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit, i) => (
            <li
              key={benefit.key}
              className={`border-b border-cream/20 py-10 xl:border-b-0 ${
                i % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
              } ${i > 0 ? "xl:pl-8" : ""} ${i < benefits.length - 1 ? "xl:border-r xl:pr-8" : "xl:border-r-0"}`}
            >
              <Reveal delay={i * 110}>
                <div className="flex items-start justify-between">
                  <Diagram kind={benefit.key} />
                  <span className="font-display text-lg italic text-cream/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-4xl font-light italic">{benefit.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-[1.8] text-cream/75">{benefit.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
