"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { BrandMark } from "./Brand";
import { CornerButton } from "./CornerButton";
import { contact, navLinks } from "@/lib/site-content";
import { useSectionHref } from "@/lib/section-link";

/** Distance, in px, over which the header goes from clear and tall to solid and compact. */
const SHRINK_DISTANCE = 240;

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const ref = useRef<HTMLElement>(null);
const [open, setOpen] = useState(false);
const [finishesOpen, setFinishesOpen] = useState(false);
const href = useSectionHref();

useEffect(() => {
  if (open) setFinishesOpen(false);
}, [open]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (solid) {
      el.style.setProperty("--hp", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / SHRINK_DISTANCE));
      el.style.setProperty("--hp", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [solid]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        ref={ref}
        style={solid ? ({ "--hp": 1 } as CSSProperties) : undefined}
        className="site-header fixed inset-x-0 top-0 z-50 flex items-center text-cream"
      >
        <div className="site-container mx-auto flex w-full max-w-[100rem] items-center justify-between gap-8">
          <Link href={href("#top")} className="flex items-center gap-3" aria-label="Limecoats home">
            <BrandMark className="text-olive-soft" />
            <span className="flex flex-col leading-none">
              <span className="brand-word font-wordmark font-semibold tracking-[0.2em]">
                LIMECOATS
              </span>
              <span className="brand-tag mt-1 text-[0.58rem] uppercase tracking-[0.34em] text-cream/80">
                Luxury Lime Finishes
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) =>
              "children" in link && link.children ? (
                <div key={link.href} className="relative group">
                  <button
                    type="button"
                    className="flex items-center gap-1 whitespace-nowrap py-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-cream/85 transition-colors hover:text-cream"
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-[0.6em] transition-transform group-hover:translate-y-0.5">
                      ▾
                    </span>
                  </button>
                  <div className="invisible absolute left-0 top-full z-50 w-[34rem] max-w-[calc(100vw-2rem)] translate-y-2 rounded-md bg-ink p-4 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:grid-cols-3 md:grid-cols-2 grid grid-cols-3 gap-x-6 gap-y-2">
                    {[
                      link.children.slice(0, 6),
                      link.children.slice(6, 11),
                      link.children.slice(11, 16),
                    ].map((col, ci) => (
                      <div key={ci} className="flex flex-col">
                        {col.map((c) => (
                          <Link
                            key={c.href}
                            href={href(c.href)}
                            className="block whitespace-nowrap rounded-sm px-2 py-1.5 text-[0.72rem] uppercase tracking-[0.18em] text-cream/80 hover:bg-white/10 hover:text-cream"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={href(link.href)}
                  className="group relative whitespace-nowrap py-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-cream/85 transition-colors hover:text-cream"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-olive-soft transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-5">
            <div className="hidden md:block">
              <CornerButton size="compact" href={contact.phoneHref}>
                Book a visit
              </CornerButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 text-cream lg:hidden"
            >
              <span className="sr-only">Open menu</span>
              <span className="h-0.5 w-7 bg-current" />
              <span className="h-0.5 w-7 bg-current" />
              <span className="h-0.5 w-7 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-[60] flex flex-col bg-ink px-6 pt-6 text-cream lg:hidden h-[100dvh] overflow-hidden"
      >
        <div className="flex shrink-0 items-center justify-between">
          <span className="flex items-center gap-3">
            <BrandMark className="w-9 text-olive-soft" />
            <span className="font-wordmark text-lg font-semibold tracking-[0.2em]">LIMECOATS</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-11 px-2 text-[0.7rem] uppercase tracking-[0.24em]"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-8 flex-1 overflow-y-auto pb-6">
          {navLinks.map((link, i) => (
            <div key={link.href}>
              {"children" in link && link.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={finishesOpen}
                    onClick={() => setFinishesOpen((v) => !v)}
                    className="flex w-full items-baseline justify-between gap-5 border-b border-cream/15 py-4 font-display text-4xl font-light"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="w-6 font-sans text-[0.65rem] tracking-[0.2em] text-olive-soft">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-2xl transition-transform duration-300 ${finishesOpen ? "rotate-180" : ""}`}
                    >
                      ▾
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${finishesOpen ? "max-h-[40rem] opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="flex flex-col border-b border-cream/15 pb-2 pl-12">
                      {link.children.map((c) => (
                        <Link
                          key={c.href}
                          href={href(c.href)}
                          onClick={() => setOpen(false)}
                          className="py-2 text-sm font-normal tracking-[0.16em] text-cream/70 hover:text-cream"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={href(link.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 border-b border-cream/15 py-4 font-display text-4xl font-light"
                >
                  <span className="w-6 font-sans text-[0.65rem] tracking-[0.2em] text-olive-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
        <div className="shrink-0 space-y-1 text-sm text-cream/75 pb-6">
          <CornerButton size="compact" href={contact.phoneHref} className="mb-2">
            Book a visit
          </CornerButton>
          <a href={contact.phoneHref} className="block">
            {contact.phoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`} className="block">
            {contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
