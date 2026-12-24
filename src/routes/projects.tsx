import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ProjectsPage } from "@/components/site/ProjectsPage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Limecoats | Luxury Lime Finishes" },
      {
        name: "description",
        content:
          "Explore residential, commercial and studio lime-plaster projects from Limecoats across Mumbai and beyond.",
      },
    ],
  }),
  component: ProjectsRoute,
});

function ProjectsRoute() {
  return (
    <>
      <SiteHeader />
      <ProjectsPage />
      <SiteFooter />
    </>
  );
}
