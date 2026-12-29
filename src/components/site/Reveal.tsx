"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Fades its children up into view the first time they enter the viewport. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  blur = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Optional backdrop blur that clears on reveal (off by default). */
  blur?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            if (blur) (entry.target as HTMLElement).style.filter = "";
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [blur]);

  const style: CSSProperties = {
    ...(delay ? { transitionDelay: `${delay}ms` } : {}),
    ...(blur ? { filter: "blur(12px)" } : {}),
  };

  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
