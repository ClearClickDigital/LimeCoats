"use client";

import { CornerButton } from "./CornerButton";
import { projects } from "@/lib/site-content";

const arch =
  "shrink-0 rounded-b-lg rounded-t-full border-[3px] border-[#fbf9ea] object-cover shadow-[0_10px_22px_rgb(61_47_18/0.2)] transition-transform duration-300 ease-out motion-reduce:transition-none";

const styles = [
  "h-28 w-20 md:h-36 md:w-24 -rotate-6 motion-safe:group-hover:-translate-x-2.5 motion-safe:group-hover:-rotate-[10deg]",
  "relative z-10 -mx-5 h-36 w-24 md:h-48 md:w-28 motion-safe:group-hover:-translate-y-1.5",
  "h-28 w-20 md:h-36 md:w-24 rotate-6 motion-safe:group-hover:translate-x-2.5 motion-safe:group-hover:rotate-[10deg]",
];

export function ProjectCta() {
  const photos = projects.filter((p) => p.images.length > 0).slice(0, 3);

  return (
    <div className="group relative mx-auto mt-20 w-full max-w-[57.25rem] rounded-[20px] bg-[#dfcfae] md:min-h-[15rem] md:flex md:items-center">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
        <svg viewBox="0 0 700 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <g fill="#f3ead5" opacity="0.55">
            <circle cx="8" cy="10" r="58" />
            <circle cx="690" cy="250" r="66" />
          </g>
          <g fill="none" stroke="#f3ead5" strokeWidth="2">
            <path d="M400 260V160a100 100 0 0 1 200 0v100M422 260V162a78 78 0 0 1 156 0v98" />
            <path d="M530 0c40 45 80 80 120 65s40-30 60-35M575 0c30 28 55 42 80 32s35-20 55-27" />
          </g>
        </svg>
      </div>

      <div className="relative flex flex-col items-center gap-5 px-5 pb-8 text-center md:block md:w-full md:py-8 md:pl-8 md:pr-80 md:text-left">
        <div className="-mt-10 flex items-end justify-center md:absolute md:bottom-[4.25rem] md:right-8 md:mt-0">
          {photos.map((p, i) => (
            <img key={p.title} src={p.images[0]} alt="" className={`${arch} ${styles[i]}`} />
          ))}
        </div>

        <div>
          <span className="inline-block rounded-full bg-[#fbf9ea] px-3 py-1 text-xs text-[#06204d]">
            Your project
          </span>
          <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight text-[#06204d]">
            Planning a space of <em className="text-[#5c5724]">your own?</em>
          </h3>
          <p className="mt-3 text-sm text-[#06204d]/90 md:text-base">
            Tell us about your walls and we'll help you choose a finish.
          </p>
        </div>

        <div className="md:absolute md:bottom-1 md:right-8 md:flex md:w-[16.5rem] md:justify-center">
          <CornerButton size="compact" href="/contact#enquiry">
            Start your project
          </CornerButton>
        </div>
      </div>
    </div>
  );
}
