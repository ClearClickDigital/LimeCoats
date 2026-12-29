"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { projects } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { CornerButton } from "./CornerButton";
import { Lightbox } from "./Lightbox";

// Optimised copy of the original src/assets/project-lines.png (used as a CSS mask).
const lines = "/assets/project-lines.png";

type RecentWorkProps = {
  label: string;
  heading: ReactNode;
  description: string;
  showTopFade?: boolean;
};

/**
 * Shared "recent work" project grid used by both the home and About pages so
 * the cards, hover, popup and "View more projects" button stay identical.
 * Pass showTopFade={false} on /about to drop the sand top fade (and instead
 * mask the decorative texture/line artwork out over the top 5rem).
 */
export function RecentWork({ label, heading, description, showTopFade = true }: RecentWorkProps) {
  const [open, setOpen] = useState<(typeof projects)[number] | null>(null);
  const shown = projects.slice(0, 6);

  return (
    <section
      id="recent-work"
      className="relative isolate overflow-hidden plaster-grain bg-background py-14 md:py-16"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${
          showTopFade
            ? ""
            : "[mask-image:linear-gradient(to_bottom,#000_0%,transparent_5rem)]"
        }`}
      >
        {["top-0", "bottom-0"].map((position) => (
          <div
            key={position}
            className={`absolute left-1/2 ${position} aspect-[16/9] w-full min-w-[56rem] -translate-x-1/2 opacity-10 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]`}
          >
            <div
              className="h-full w-full bg-[#B8943F]"
              style={{
                maskImage: `url(${lines})`,
                WebkitMaskImage: `url(${lines})`,
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
              }}
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-sand to-transparent"
        style={showTopFade ? undefined : { display: "none" }}
      />
      {!showTopFade ? null : null}
      <div className="site-container">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="text-olive-deep">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.32em]">
                {label}
              </span>
            </div>
            <h2 className="mt-8 font-display text-[clamp(1.75rem,5vw,4rem)] font-light leading-none tracking-[-0.015em]">
              {heading}
            </h2>
          </div>
          <p className="text-sm leading-[1.2] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:mt-14">
            {description}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project, i) => {
            const hasImages = project.images.length > 0;
            const card = (
              <>
                {hasImages ? (
                  <Image
                    src={project.images[0]!}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06]"
                  />
                ) : (
                  <div
                    data-placeholder="project-photo"
                    className="awaiting flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
                  >
                    <span className="text-[0.62rem] font-medium uppercase tracking-[0.3em] text-olive-deep">
                      Placeholder
                    </span>
                    <span className="font-display text-2xl italic">
                      Project photo {i + 1}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      To be supplied
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/55 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-60" />
                <div className="absolute inset-0 flex translate-y-3 flex-col items-center justify-center gap-2 p-4 text-center opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:justify-end [@media(hover:none)]:opacity-100">
                  <span className="font-display text-xl text-white md:text-2xl">
                    {project.title}
                  </span>
                  <span className="text-[0.65rem] uppercase tracking-[0.24em] text-white/80">
                    {project.info}
                  </span>
                </div>
              </>
            );

            if (hasImages) {
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setOpen(project)}
                  className="group relative block aspect-square w-full overflow-hidden rounded-xl text-left"
                >
                  {card}
                </button>
              );
            }
            return (
              <div
                key={i}
                className="group relative block aspect-square w-full overflow-hidden rounded-xl"
              >
                {card}
              </div>
            );
          })}
        </Reveal>

        <div className="mt-12 flex justify-center">
          <CornerButton href="/projects">View more projects</CornerButton>
        </div>
      </div>

      {open && (
        <Lightbox
          item={{
            title: open.title,
            info: open.info,
            images: open.images,
          }}
          onClose={() => setOpen(null)}
          label="gallery"
          cta="Like this work?"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-15 bg-gradient-to-t from-secondary to-transparent"
      />
    </section>
  );
}