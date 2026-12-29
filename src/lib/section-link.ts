"use client";

import { usePathname } from "next/navigation";

/**
 * Next.js port of the original TanStack hook: returns a function that turns an
 * in-page anchor (e.g. "#about") into a cross-page link: on the home page it
 * stays "#about", on any other page it points at "/#about" so the
 * header/footer links land on the home page.
 *
 * `useRouterState` -> `usePathname` from next/navigation. The returned href is
 * consumed by <Link> (see SiteHeader, SiteFooter, CornerButton).
 */
export function useSectionHref() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);
}
