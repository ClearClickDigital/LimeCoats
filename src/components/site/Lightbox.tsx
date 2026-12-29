"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CornerButton } from "./CornerButton";

export type LightboxItem = {
  title: string;
  info: string;
  images: string[];
  placeholder?: boolean;
};

export function Lightbox({
  item,
  onClose,
  label = "variants",
  cta = "Like this finish?",
}: {
  item: LightboxItem;
  onClose: () => void;
  label?: string;
  cta?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const count = item.images.length;
  const step = (d: number) => setI((n) => (n + d + count) % count);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!ref.current?.open) ref.current?.showModal();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/50 text-2xl text-white hover:bg-black/80";

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label={`${item.title} ${label}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-auto h-[90dvh] max-h-none w-[90vw] max-w-[72rem] overflow-hidden rounded-2xl bg-neutral-900 p-0 text-white backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col lg:flex-row">
        <div className="relative min-h-0 flex-1 bg-black">
          {item.placeholder && (
            <span className="absolute left-2 top-2 z-10 rounded-full bg-black/70 px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.18em] text-white">
              Sample image
            </span>
          )}
          <Image
            src={item.images[i] ?? item.images[0] ?? ""}
            alt={`${item.title}, ${label} ${i + 1}`}
            fill
            sizes="(min-width: 1024px) 70vw, 90vw"
            quality={82}
            className="object-contain p-3"
          />
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label={`Previous ${label}`}
                onClick={() => step(-1)}
                className={`${arrow} left-3`}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label={`Next ${label}`}
                onClick={() => step(1)}
                className={`${arrow} right-3`}
              >
                ›
              </button>
            </>
          )}
        </div>

        <aside className="flex flex-col max-h-[45%] shrink-0 overflow-y-auto p-6 lg:max-h-none lg:w-[22rem] lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-3xl">{item.title}</h3>
            <button
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
              className="text-3xl leading-none text-white/60 hover:text-white"
            >
              ×
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{item.info}</p>
          <p className="mt-8 text-[0.7rem] uppercase tracking-[0.24em] text-white/50">
            {label === "variants" ? "Variants" : "Gallery"} ({count})
          </p>
          <div className="mt-4 grid grid-cols-4 gap-3 lg:grid-cols-3">
            {item.images.map((src, n) => (
              <button
                type="button"
                key={src}
                onClick={() => setI(n)}
                aria-label={`Show ${label} ${n + 1}`}
                aria-pressed={n === i}
                className={`relative aspect-square overflow-hidden rounded-lg border-2 ${n === i ? "border-white" : "border-transparent opacity-50 hover:opacity-100"}`}
              >
                <Image src={src} alt="" fill sizes="6rem" loading="lazy" className="object-cover" />
              </button>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <p className="mb-4 font-display text-2xl italic">{cta}</p>
            <div className="ml-3" onClick={() => ref.current?.close()}>
              <CornerButton size="compact" light href="#contact" className="text-white">
                Book a visit
              </CornerButton>
            </div>
          </div>
        </aside>
      </div>
    </dialog>
  );
}
