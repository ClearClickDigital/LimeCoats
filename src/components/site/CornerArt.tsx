/**
 * The brushed-corner artwork used by CornerButton, extracted so the "Who we
 * are" images can reuse the exact same graphics without duplicating or
 * altering them. Behaviour and visuals are unchanged.
 */
export function CornerArt({
  className,
  compact,
}: {
  className: string;
  compact?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute transition-[width] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none ${
        compact
          ? "h-6 w-9 group-hover:w-[75%] group-focus-visible:w-[75%]"
          : "h-12 w-[4.5rem] group-hover:w-[65%] group-focus-visible:w-[65%]"
      } ${className}`}
    >
      <svg
        viewBox="0 0 70 8"
        preserveAspectRatio="none"
        className={`absolute left-0 top-0 w-full overflow-visible fill-olive-soft ${compact ? "h-1" : "h-2"}`}
      >
        <path d="M0 3.5C19 1 44 4 70 1.5L67 3.5C46 6.5 23 5 1 7.5Z" />
      </svg>
      <svg
        viewBox="0 0 8 46"
        preserveAspectRatio="none"
        className={`absolute left-0 top-0 h-full overflow-visible fill-olive-soft ${compact ? "w-1" : "w-2"}`}
      >
        <path d="M4 46C2 34 3.5 17 2.5 2L7.5 1C6.5 15 8 30 5 46Z" />
      </svg>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`absolute opacity-75 ${
          compact
            ? "left-[5px] top-[5px] h-[calc(100%-5px)] w-[calc(100%-10px)]"
            : "left-[9px] top-[9px] h-[calc(100%-9px)] w-[calc(100%-20px)]"
        }`}
      >
        <path
          d="M0 100V0H100"
          fill="none"
          className="stroke-olive-soft"
          strokeWidth="1.3"
          strokeDasharray="70 3 25 2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}