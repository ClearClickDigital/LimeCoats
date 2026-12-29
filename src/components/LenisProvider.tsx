"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import "lenis/dist/lenis.css";

type LenisLike = {
  scrollTo: (to: number | string, opts?: Record<string, unknown>) => void;
  stop: () => void;
  start: () => void;
};

/**
 * Root Lenis setup (client-only).
 * - lerp 0.1, smooth wheel, native (unsmoothed) touch scrolling.
 * - Respect reduced motion (Lenis keeps scroll but without smoothing/instant
 *   programmatic moves).
 * - Pauses while a popup/lightbox/menu is open (body scroll lock) or inside a
 *   [data-lenis-prevent] scroll container.
 * - In-page anchors glide to the section, offset by the fixed header height.
 * - A brand-new page starts at the top; back/forward keep the prior position.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<LenisRef>(null);
  const instanceRef = useRef<LenisLike | null>(null);
  const isFirst = useRef(true);
  const isPop = useRef(false);

  useEffect(() => {
    const instance = lenisRef.current?.lenis as unknown as LenisLike | undefined;
    if (instance) instanceRef.current = instance ?? null;
  }, []);

  // Anchor links + pause/resume, bound once the instance exists.
  useEffect(() => {
    const instance = lenisRef.current?.lenis as unknown as LenisLike | undefined;
    if (!instance) return;

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id || id === "top") return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const header = document.querySelector(".site-header");
      const offset = header ? header.getBoundingClientRect().height : 0;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      instance.scrollTo(y, { duration: 1.2 });
    };
    document.addEventListener("click", onClick);

    const sync = () => {
      const l = instanceRef.current;
      if (!l) return;
      const locked =
        document.body.style.overflow === "hidden" ||
        document.querySelector("[data-lenis-prevent]") !== null;
      if (locked) l.stop();
      else l.start();
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onPop = () => {
      isPop.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (isPop.current) {
      isPop.current = false;
      return; // restore the browser's native position
    }
    lenisRef.current?.lenis?.scrollTo(0, { immediate: true } as never);
  }, [pathname]);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
        respectReducedMotion: true,
        autoRaf: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}