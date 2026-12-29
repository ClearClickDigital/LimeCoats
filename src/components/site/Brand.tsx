// Optimised copy of the original src/assets/limecoats-mark.png (served from public/).
const markUrl = "/assets/limecoats-mark.png";

/** The brushed-square mark from the logo, tinted with the current text colour. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`brand-mark ${className}`}
      style={{ maskImage: `url(${markUrl})` }}
    />
  );
}

export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.32em]">
      {index && (
        <>
          <span className="font-display text-base italic tracking-normal opacity-70">{index}</span>
          <span className="h-px w-10 bg-current opacity-40" />
        </>
      )}
      <span>{children}</span>
    </p>
  );
}
