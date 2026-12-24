// Small line icons in the same style as the "Why lime" cards.
// Order matches `distinctions`: artistry, service, eco, materials.
const css = `
.di-flow { stroke-dasharray: 3 4; animation: di-flow 1.4s linear infinite; }
.di-trowel { animation: di-trowel 3s ease-in-out infinite; }
.di-sway { transform-origin: 24px 40px; animation: di-sway 3.5s ease-in-out infinite; }
.di-twinkle { animation: di-twinkle 2.2s ease-in-out infinite; }
@keyframes di-flow { to { stroke-dashoffset: -14; } }
@keyframes di-trowel { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(5px); } }
@keyframes di-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes di-twinkle { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .di-flow, .di-trowel, .di-sway, .di-twinkle { animation: none; }
}
`;

const icons = [
  // Bespoke artistry: a trowel working the wall
  <>
    <g className="di-trowel">
      <path d="M10 26 34 20l3 8-24 4z" />
      <path d="M23 23l-2-8 9-3" />
    </g>
    <path className="di-flow stroke-olive" d="M6 40q6-5 12 0t12 0 12 0" />
  </>,
  // End-to-end service: one continuous loop from consultation to aftercare
  <>
    <circle className="di-flow stroke-olive" cx="24" cy="24" r="15" />
    <circle cx="24" cy="9" r="3.5" className="fill-background" />
    <circle cx="37" cy="31.5" r="3.5" className="fill-background" />
    <circle cx="11" cy="31.5" r="3.5" className="fill-background" />
  </>,
  // Eco-first: a sprout
  <>
    <g className="di-sway">
      <path d="M24 40V20" />
      <path
        className="stroke-olive"
        d="M24 28C15 29 10 23 10 16c8-1 14 4 14 12z"
      />
      <path
        className="stroke-olive"
        d="M24 22c0-9 6-14 14-13 0 8-5 14-14 13z"
      />
    </g>
    <path d="M10 40h28" />
  </>,
  // European-grade materials: a cut mineral with a glint
  <>
    <path d="M14 18h20l6 8-16 15L8 26z" />
    <path className="stroke-olive" d="M8 26h32M14 18l5 8 5 15 5-15 5-8" />
    <path className="di-twinkle stroke-olive" d="M38 5v10M33 10h10" />
  </>,
];

export function DistinctionIcon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-11 w-11 shrink-0 text-foreground"
    >
      <style>{css}</style>
      {icons[index % icons.length]}
    </svg>
  );
}
