"use client";

import { CornerButton } from "./CornerButton";

type CtaBannerProps = {
  heading: React.ReactNode;
  text: React.ReactNode;
  buttonLabel: string;
  buttonHref: string;
  imageCircle?: React.ReactNode;
  chip?: React.ReactNode;
  className?: string;
};

export function CtaBanner({
  heading,
  text,
  buttonLabel,
  buttonHref,
  imageCircle,
  chip,
  className,
}: CtaBannerProps) {
  return (
    <div
      className={`
        group relative mt-12 rounded-[20px] bg-[#dfcfae] border-[3px] border-[#fbf9ea] w-full max-w-[57.25rem]
        -mx-2.5 md:mx-auto ${className ?? ""}
      `}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
        <svg
          viewBox="0 0 700 260"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="8" cy="10" r="58" fill="#f3ead5" opacity="0.55" />
          <circle cx="28" cy="96" r="24" fill="#f3ead5" opacity="0.55" />
          <circle cx="690" cy="250" r="66" fill="#f3ead5" opacity="0.55" />
          <circle cx="628" cy="262" r="30" fill="#f3ead5" opacity="0.55" />
          <path
            d="M300 260V150a70 70 0 0 1 140 0v110M322 260V152a48 48 0 0 1 96 0v108M430 0C470 60 560 20 610 70s70 30 100 20M460 0c36 40 120 4 170 54s50 22 80 14"
            fill="none"
            stroke="#f3ead5"
            strokeWidth="2"
            opacity="0.8"
          />
        </svg>
      </div>
      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between px-5 py-[2.125rem] md:px-8 md:py-[2.625rem] md:min-h-[14rem]">
        <div className="flex flex-col gap-2 md:pr-60">
          {chip && (
            <span className="inline-block w-fit self-center md:self-start rounded-full bg-[#fbf9ea] px-3 py-1 text-xs text-[#06204d]">
              {chip}
            </span>
          )}
          <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight text-[#06204d]">
            {heading}
          </h3>
          <p className="mt-2 text-sm leading-[1.3] text-[#06204d]/90 md:text-base">
            {text}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4 md:absolute md:right-8 md:bottom-6 md:order-last order-first">
          {imageCircle}
          <CornerButton size="compact" href={buttonHref}>
            {buttonLabel}
          </CornerButton>
        </div>
      </div>
    </div>
  );
}
