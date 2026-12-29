"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { type TouchEvent as ReactTouchEvent } from "react";
import { testimonials } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const count = testimonials.length;
  const goTo = useCallback(
    (n: number) => setI((p) => Math.min(Math.max(p + n, 0), count - 1)),
    [count],
  );
  const next = useCallback(() => goTo(1), [goTo]);
  const prev = useCallback(() => goTo(-1), [goTo]);

  useEffect(() => {
    containerRef.current?.querySelectorAll("video").forEach((v) => v.pause());
  }, [i]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) {
      dialog.showModal();
      videoRef.current?.play().catch(() => {});
    } else if (active === null && dialog.open) {
      dialog.close();
    }
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActive(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Stored in a ref (instead of a render-scoped `let`) so the handlers can
  // share it without mutating a value captured during render.
  const touchStartX = useRef(0);
  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]!.clientX;
  };
  const onTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    const endX = e.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
  };

  const arrowClass =
    "h-11 w-11 rounded-md bg-olive text-2xl text-cream transition-opacity hover:opacity-80 disabled:opacity-35";

  const open = active !== null ? testimonials[active] : null;

  return (
    <section
      id="testimonials"
      className="relative bg-secondary py-16 md:py-20"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex w-full justify-center text-olive-deep">
            <SectionLabel index="">Testimonials</SectionLabel>
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-none">
            In their <em className="text-olive-deep">own words.</em>
          </h2>
        </Reveal>

        <div className="mx-auto mt-8 grid max-w-6xl grid-cols-2 items-center gap-4 lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:gap-10">
          <div
            ref={containerRef}
            className="col-span-2 overflow-hidden lg:col-span-1 lg:col-start-2 lg:row-start-1"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${-i * 100}%)` }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  inert={idx !== i}
                  className="grid w-full min-w-full shrink-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14"
                >
                  <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-xl bg-muted lg:col-start-2 lg:row-start-1">
                    <button
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Play testimonial ${idx + 1}`}
                      className="group absolute inset-0 block h-full w-full"
                    >
                      <video
                        src={t.media.src}
                        preload="metadata"
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-olive text-2xl text-cream shadow-lg transition-transform duration-300 group-hover:scale-110">
                          ▶
                        </span>
                      </span>
                    </button>
                  </div>
                  <div className="lg:col-start-1 lg:row-start-1">
                    <h3 className="font-display text-3xl text-foreground">{t.title}</h3>
                    <blockquote className="mt-4 max-w-2xl text-base leading-[1.8] text-muted-foreground">
                      {t.quote}
                    </blockquote>
                    <p className="mt-6 font-display text-xl text-olive-deep">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            disabled={i === 0}
            className={`justify-self-end lg:col-start-1 lg:row-start-1 ${arrowClass}`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            disabled={i === count - 1}
            className={`justify-self-start lg:col-start-3 lg:row-start-1 ${arrowClass}`}
          >
            ›
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Testimonial video"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto h-[90dvh] max-h-none w-[90vw] max-w-[56rem] overflow-hidden rounded-2xl bg-neutral-900 p-0 text-white backdrop:bg-black/80"
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <button
            type="button"
            aria-label="Close testimonial"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-2xl leading-none text-white hover:bg-black/90"
          >
            ×
          </button>
          {open && (
            <video
              key={open.media.src}
              ref={videoRef}
              src={open.media.src}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </dialog>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-15 bg-gradient-to-t from-background to-transparent"
      />
    </section>
  );
}
