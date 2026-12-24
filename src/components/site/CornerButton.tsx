import type { ComponentPropsWithoutRef, ReactNode } from "react";

function Corner({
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

const base =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-9 py-5 text-[0.72rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";

const compactBase =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 hover:text-olive-soft focus-visible:text-olive-soft motion-reduce:transition-none";

const compactLightBase =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";

type Size = { size?: "default" | "compact" };
type Tone = { light?: boolean };
type AsSpan = { as?: "span" };
type AnchorProps = ComponentPropsWithoutRef<"a"> & { href: string } & Size &
  Tone;
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: undefined;
} & Size &
  Tone;
type SpanProps = ComponentPropsWithoutRef<"span"> & AsSpan & Size & Tone;

export function CornerButton(props: AnchorProps | ButtonProps | SpanProps) {
  const compact = (props as Size).size === "compact";
  const light = (props as Tone).light === true;

  const inner = (children: ReactNode) => (
    <>
      <Corner
        compact={compact}
        className={`-scale-x-100 ${compact ? "-right-1 -top-1" : "-right-2 -top-2"}`}
      />
      <span className="grid place-items-center">
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 tracking-[0.36em]"
        >
          {children}
        </span>
        <span className="col-start-1 row-start-1 tracking-[0.26em] transition-[letter-spacing] duration-500 ease-out group-hover:tracking-[0.36em] group-focus-visible:tracking-[0.36em] motion-reduce:transition-none">
          {children}
        </span>
      </span>
      <Corner
        compact={compact}
        className={`-scale-y-100 ${compact ? "-bottom-1 -left-1" : "-bottom-2 -left-2"}`}
      />
    </>
  );
  const cls = (extra = "") => {
    const b = compact ? (light ? compactLightBase : compactBase) : base;
    return `${b} ${extra}`;
  };

  if ((props as AnchorProps).href !== undefined) {
    const {
      className,
      children,
      size: _size,
      light: _light,
      ...rest
    } = props as AnchorProps;
    return (
      <a {...rest} className={cls(className)}>
        {inner(children)}
      </a>
    );
  }
  if ((props as SpanProps).as === "span") {
    const {
      className,
      children,
      size: _size,
      light: _light,
      as: _as,
      ...rest
    } = props as SpanProps;
    return (
      <span {...rest} className={cls(className)}>
        {inner(children)}
      </span>
    );
  }
  const {
    className,
    children,
    size: _size,
    light: _light,
    type = "button",
    ...rest
  } = props as ButtonProps;
  return (
    <button {...rest} type={type} className={cls(className)}>
      {inner(children)}
    </button>
  );
}
