import type { Metadata } from "next";

import { ProjectsPage } from "@/components/site/ProjectsPage";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { pageMetadata } from "@/lib/site";

// Ported from src/routes/projects.tsx (title + description unchanged).
export const metadata: Metadata = pageMetadata({
  title: "Projects — Limecoats | Luxury Lime Finishes",
  description:
    "Explore residential, commercial and studio lime-plaster projects from Limecoats across Mumbai and beyond.",
  path: "/projects",
  ogImage: "/og/projects.jpg",
  ogImageAlt: "An arched niche finished in lime plaster",
});

export default function ProjectsRoute() {
  return (
    <>
      <SiteHeader />
      {/* ProjectsPage renders its own <main id="projects-page"> landmark, as in the source. */}
      <ProjectsPage />
      <SiteFooter />
    </>
  );
}
