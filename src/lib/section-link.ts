import { useRouterState } from "@tanstack/react-router";

/**
 * Returns a function that turns an in-page anchor (e.g. "#about") into a
 * cross-page link: on the home page it stays "#about", on any other page
 * it points at "/#about" so the header/footer links land on the home page.
 */
export function useSectionHref() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isHome = pathname === "/";

  return (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;
}
