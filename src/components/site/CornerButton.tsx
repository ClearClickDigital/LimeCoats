import Link from "next/link";
import type { ComponentProps, ComponentPropsWithoutRef, ReactNode } from "react";
import { CornerArt } from "./CornerArt";

const base =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-9 py-5 text-[0.72rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";

const compactBase =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 hover:text-olive-soft focus-visible:text-olive-soft motion-reduce:transition-none";

const compactLightBase =
  "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";

type Size = { size?: "default" | "compact" };
type Tone = { light?: boolean };
type AsSpan = { as?: "span" };
type AnchorProps = ComponentPropsWithoutRef<"a"> & { href: string } & Size & Tone;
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
      <CornerArt
        compact={compact}
        className={`-scale-x-100 ${compact ? "-right-1 -top-1" : "-right-2 -top-2"}`}
      />
      <span className="grid place-items-center">
        <span aria-hidden="true" className="invisible col-start-1 row-start-1 tracking-[0.36em]">
          {children}
        </span>
        <span className="col-start-1 row-start-1 tracking-[0.26em] transition-[letter-spacing] duration-500 ease-out group-hover:tracking-[0.36em] group-focus-visible:tracking-[0.36em] motion-reduce:transition-none">
          {children}
        </span>
      </span>
      <CornerArt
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
    const { className, children, size: _size, light: _light, href, ...rest } = props as AnchorProps;
    // Internal links (routes and in-page anchors) go through next/link so
    // client-side navigation and hash scrolling work; tel:, mailto: and
    // external URLs stay plain anchors.
    if (href.startsWith("/") || href.startsWith("#")) {
      // Anchor props and Link props are structurally compatible at runtime; the
      // cast keeps `exactOptionalPropertyTypes` happy with React's handler types.
      const linkProps = { href, ...rest } as ComponentProps<typeof Link>;
      return (
        <Link {...linkProps} className={cls(className)}>
          {inner(children)}
        </Link>
      );
    }
    return (
      <a href={href} {...rest} className={cls(className)}>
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
