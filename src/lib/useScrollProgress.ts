"use client";

import { useEffect, useRef } from "react";

/**
 * Sets --p on the element as it crosses the screen:
 * 1 = just entering from below, 0 = centred, -1 = leaving at the top.
 * Returns a ref to attach to the element that should move.
 *
 * Unchanged behaviour from the TanStack Start app: when the visitor prefers
 * reduced motion the hook writes nothing, so the base (untransformed) styles
 * are left alone.
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const range = (window.innerHeight + rect.height) / 2;
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      const p = Math.max(-1, Math.min(1, offset / range));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
