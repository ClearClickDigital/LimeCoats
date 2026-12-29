// Four line icons for "What we stand for", drawn in the same style as
// DistinctionIcons: 1.3px strokes, olive accents, dashed flowing lines.
const css = `
.pw-flow { stroke-dasharray: 3 4; animation: pw-flow 1.6s linear infinite; }
.pw-trowel { animation: pw-trowel 3s ease-in-out infinite; }
.pw-sway { transform-origin: 24px 30px; animation: pw-sway 3.6s ease-in-out infinite; }
.pw-twinkle { animation: pw-twinkle 2.4s ease-in-out infinite; }
@keyframes pw-flow { to { stroke-dashoffset: -14; } }
@keyframes pw-trowel { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(5px); } }
@keyframes pw-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes pw-twinkle { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .pw-flow, .pw-trowel, .pw-sway, .pw-twinkle { animation: none; }
}
`;

const icons = [
  // Artistry: a trowel drawing a curved stroke
  <>
    <g className="pw-trowel">
      <path d="M12 30 34 23l3 9-22 5z" />
      <path d="M23 27l-2-8 9-3" />
    </g>
    <path className="pw-flow stroke-olive" d="M6 42q7-6 14 0t14 0 14 0" />
  </>,
  // Sustainability: a leaf inside a slowly flowing circle
  <>
    <circle className="pw-flow stroke-olive" cx="24" cy="24" r="16" />
    <g className="pw-sway">
      <path d="M24 34V18" />
      <path
        className="stroke-olive"
        d="M24 26c-9-1-13-7-13-12 9 0 13 6 13 12z"
      />
      <path
        className="stroke-olive"
        d="M24 22c0-8 6-12 13-11 0 8-6 12-13 11z"
      />
    </g>
  </>,
  // Excellence: a faceted stone with a twinkle
  <>
    <path d="M13 19h22l6 9-18 16L7 28z" />
    <path className="stroke-olive" d="M7 28h34M13 19l5 9 5 16 5-16 5-9" />
    <path className="pw-twinkle stroke-olive" d="M39 5v11M33.5 10.5h11" />
  </>,
  // Trust: two cleanly interlocked rings framed by flowing olive arcs
  <>
    <path d="M25.97 17.96A10 10 0 1 1 21.56 14.66" />
    <path
      className="stroke-olive"
      d="M22.03 30.04A10 10 0 1 1 26.44 33.34"
    />
    <path
      className="pw-flow stroke-olive"
      d="M11.79 9.45A19 19 0 0 1 36.21 9.45"
    />
    <path
      className="pw-flow stroke-olive"
      d="M36.21 38.55A19 19 0 0 1 11.79 38.55"
    />
  </>,
];

export function PrincipleIcon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-20 w-20 shrink-0 text-olive-deep"
    >
      <style>{css}</style>
      {icons[index % icons.length]}
    </svg>
  );
}