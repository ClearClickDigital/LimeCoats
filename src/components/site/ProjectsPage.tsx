import { useState } from "react";
import { CornerButton } from "./CornerButton";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";
import { Lightbox } from "./Lightbox";
import { clients } from "@/lib/site-content";
import aboutWall from "@/assets/about-niche-wall.jpg";

type Filter = "all" | "Residential" | "Commercial";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All projects" },
  { key: "Residential", label: "Residential" },
  { key: "Commercial", label: "Commercial" },
];

const PAGE_SIZE = 9;

export function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState<(typeof clients)[number] | null>(null);

  const shown = clients.filter(
    (c) => filter === "all" || c.category === filter,
  );
  const page = shown.slice(0, visible);
  const remaining = shown.length - visible;

  const chooseFilter = (next: Filter) => {
    setFilter(next);
    setVisible(PAGE_SIZE);
  };

  return (
    <main id="projects-page">
      <section className="relative isolate overflow-hidden bg-background">
        <img
          src={aboutWall}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/70" />
        <div className="relative mx-auto flex min-h-[22rem] max-w-[100rem] flex-col justify-center px-6 pb-24 pt-24 md:px-12 md:pt-32">
          <div className="text-olive-soft">
            <SectionLabel index="">Our projects</SectionLabel>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08] text-cream">
            Our <em className="text-olive-soft">Projects</em>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">
            A look at the walls we have finished in lime and natural minerals.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-[100rem] px-6 md:px-12">
          <Reveal className="text-center">
            <div className="flex w-full justify-center text-olive-deep">
              <SectionLabel index="">Selected work</SectionLabel>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]">
              Homes, studios and{" "}
              <em className="text-olive-soft">restaurants</em>
            </h2>
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => chooseFilter(f.key)}
                aria-pressed={filter === f.key}
                className={`rounded-md px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors ${
                  filter === f.key
                    ? "bg-ink text-cream"
                    : "bg-olive text-cream hover:bg-olive-deep"
                }`}
              >
                {f.label}
              </button>
            ))}
          </Reveal>

          <Reveal className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.map((c, i) => {
              const images = c.images;
              const hasImages = images.length > 0;
              return (
                <button
                  key={`${c.client}-${i}`}
                  type="button"
                  onClick={() => setOpen(c)}
                  aria-label={`View ${c.client} variants`}
                  className="group relative block overflow-hidden rounded-xl bg-card p-3 text-left shadow-[0_0_18px_rgb(0_0_0/0.28)] transition-shadow hover:shadow-[0_0_28px_rgb(0_0_0/0.35)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <img
                      src={images[0]}
                      alt={c.client}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06]"
                    />
                  </div>
                  <div className="mt-3 flex flex-col items-center gap-1 text-center">
                    <span className="font-display text-2xl leading-tight text-foreground">
                      {c.client}
                    </span>
                    <span className="text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                      {c.detail}
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {c.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </Reveal>

          <div className="mt-12 flex justify-center">
            {remaining > 0 ? (
              <CornerButton onClick={() => setVisible((n) => n + PAGE_SIZE)}>
                Load more
              </CornerButton>
            ) : (
              <p className="text-center text-sm text-muted-foreground">
                You have reached the end of the list.
              </p>
            )}
          </div>
        </div>
      </section>

      {open && (
        <Lightbox
          item={{
            title: open.client,
            info: `${open.detail} ${open.description}`.trim(),
            images: [...open.images],
          }}
          onClose={() => setOpen(null)}
          label="gallery"
          cta="Like this work?"
        />
      )}
    </main>
  );
}
