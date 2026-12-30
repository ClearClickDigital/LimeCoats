"use client";

import { useRef, useState } from "react";
import { SampleRequestForm } from "./SampleRequestForm";
import { SectionLabel } from "./Brand";
import { CornerButton } from "./CornerButton";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { articles, attributes, bestFor, downloads, faqs, features, shades } from "@/lib/finish-content";
import { projects } from "@/lib/site-content";

export type FinishProps = { name: string; note: string; images: string[] };
const PER_PAGE = 12;

function Title({ label, text, accent, light = false }: { label: string; text: string; accent: string; light?: boolean }) {
  return (
    <div>
      <div className={light ? "text-olive-soft" : "text-olive-deep"}><SectionLabel index="">{label}</SectionLabel></div>
      <h2 className="mt-4 font-display text-[clamp(2rem,3.5vw,3.25rem)] font-light leading-none">
        {text} <em className={light ? "text-olive-soft" : "text-olive-deep"}>{accent}</em>
      </h2>
    </div>
  );
}

const TABS = [
  { id: "features", label: "Key features" },
  { id: "best", label: "Best used for" },
  { id: "pairs", label: "Pairs well with" },
] as const;

function FeatureIcon({ kind }: { kind: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-6 w-6 shrink-0 text-olive-deep" aria-hidden="true">
      {kind === 0 && <><path d="M4 18V9l4-3 4 3v9" /><path d="M12 16V6l4-3 4 3v9" /><path d="M4 18h16" /></>}
      {kind === 1 && <><path d="M12 3l7 4-7 4-7-4 7-4z" /><path d="M5 11l7 4 7-4" /></>}
      {kind === 2 && <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /></>}
      {kind === 3 && <><circle cx="12" cy="12" r="8" /><path d="M12 8v8M8 12h8" /></>}
    </svg>
  );
}

function Tabs() {
  const [active, setActive] = useState<"features" | "best" | "pairs">("features");
  const ref = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = TABS.findIndex((t) => t.id === active);
    const cur = idx < 0 ? 0 : idx;
    let next = cur;
    if (e.key === "ArrowRight") next = (cur + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (cur - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(TABS[next]!.id as typeof active);
    ref.current?.querySelector<HTMLButtonElement>(`[data-tab="${TABS[next]!.id}"]`)?.focus();
  };

  const panelClass = "mt-4 overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out data-[state=closed]:grid-rows-[0fr]";

  return (
    <div ref={ref}>
      <div role="tablist" aria-label="Finish details" className="mt-8 flex flex-wrap gap-3">
        {TABS.map((t) => {
          const on = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls="tab-panel"
              tabIndex={on ? 0 : -1}
              data-tab={t.id}
              onClick={() => setActive(t.id)}
              onKeyDown={onKeyDown}
              className={`rounded-md px-5 py-2.5 text-sm font-medium text-cream transition-colors ${
                on ? "bg-ink" : "bg-olive hover:bg-olive-deep"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="tab-panel"
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
        className="mt-4 min-h-[12rem]"
      >
        {active === "features" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <div key={f} className="flex items-start gap-4 rounded-lg border border-olive/25 bg-sand/60 p-5">
                <FeatureIcon kind={i % 4} />
                <span className="text-base leading-relaxed text-foreground">{f}</span>
              </div>
            ))}
          </div>
        )}
        {active === "best" && (
          <ul className="flex flex-wrap gap-2">
            {bestFor.map((b) => (
              <li key={b} className="rounded-full border border-olive px-4 py-2 text-sm">
                {b}
              </li>
            ))}
          </ul>
        )}
        {active === "pairs" && (
          <ul className="mr-auto grid max-w-md grid-cols-3 gap-3 justify-start">
            {[
              { name: "Wood", src: "" },
              { name: "Brass", src: "" },
              { name: "Stone", src: "/assets/finish-stone.webp" },
            ].map((p) => (
              <li key={p.name} className="group relative aspect-square overflow-hidden rounded-xl">
                {p.src ? (
                  <img
                    src={p.src}
                    alt={`${p.name} pairing`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      p.name === "Wood"
                        ? "bg-gradient-to-br from-amber-700/70 via-amber-900/80 to-amber-950"
                        : "bg-gradient-to-br from-yellow-300/70 via-yellow-600/80 to-amber-800"
                    }`}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute inset-x-0 bottom-3 text-center font-display text-lg text-cream">
                  {p.name}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function FinishDetail({ name, note, images }: FinishProps) {
  const [image, setImage] = useState(0);
  const [shade, setShade] = useState(0);
  const [page, setPage] = useState(0);
  const [openProject, setOpenProject] = useState<(typeof projects)[number] | null>(null);
  const [requesting, setRequesting] = useState(false);
  const pages = Math.ceil(shades.length / PER_PAGE);
  const pic = (i: number) => images[i % images.length] ?? images[0] ?? "";
  const activeShade = shades[shade] ?? shades[0]!;
  const featuredProjects = projects.filter((p) => p.images.length > 0).slice(0, 5);
  const ctaBg = projects[3]?.images[0] ?? projects[0]?.images[0] ?? pic(0);

  return (
    <>
      {/* 1. Gallery and product details */}
      <section className="bg-background pb-16 pt-32">
        <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col-reverse gap-4 sm:flex-row lg:sticky lg:top-28">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-sand lg:order-1">
              <img
                src={pic(image)}
                alt={`${name} finish`}
                className="h-full w-full object-contain"
              />
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                {images.slice(0, 4).map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImage(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={image === i}
                    className={`h-12 w-12 overflow-hidden rounded-full border-2 bg-white shadow-[0_2px_10px_rgb(0_0_0/0.2)] ${
                      image === i ? "border-olive ring-2 ring-olive" : "border-cream"
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Reveal>
            <div className="text-olive-deep"><SectionLabel index="">Signature finish</SectionLabel></div>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-none">
              {name} Lime Plaster
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">{note}</p>
            <div className="mt-6 space-y-3 text-base leading-snug text-muted-foreground">
              <p>
                {name} Lime Plaster brings depth and quiet character to a wall. Made from lime and natural
                mineral pigments, it is applied by hand in layers, so every surface carries its own movement
                and never looks printed or flat. Light plays across the texture through the day, softer in the
                morning and warmer in the evening.
              </p>
              <p>
                The finish sits comfortably in calm, minimal homes as well as in richer, more formal spaces
                such as studios, lobbies and restaurants. Colours can be tuned to your palette, and a sample
                board lets you see the tone and texture in your own light before work begins. As the wall
                settles, it develops a gentle patina that adds to its charm.
              </p>
            </div>
            <Tabs />
          </Reveal>
        </div>
      </section>

      {/* 2. Shade studio and sample request */}
      <section className="relative overflow-hidden bg-sand pb-16 pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-background to-transparent"
        />
        <div className="site-container relative z-10">
          <Title label="Shade studio" text="Try a" accent="colour" />
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl">
              <img src={pic(0)} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 mix-blend-color" style={{ background: activeShade.hex }} />
              <p className="absolute bottom-3 left-3 rounded-full bg-black/70 px-4 py-2 text-xs text-white">
                {activeShade.name} · indicative preview
              </p>
            </div>
            <div>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
                {shades.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((s, i) => {
                  const n = page * PER_PAGE + i;
                  return (
                    <button key={s.name} type="button" onClick={() => setShade(n)} aria-label={s.name} aria-pressed={shade === n}
                      className={`aspect-[3/4] rounded-b-md rounded-t-full ring-offset-2 ring-offset-sand transition-transform hover:-translate-y-1 ${shade === n ? "ring-2 ring-ink" : ""}`}
                      style={{ background: s.hex }} />
                  );
                })}
              </div>
              <div className="mt-6 flex items-center gap-3">
                {Array.from({ length: pages }, (_, i) => (
                  <button key={i} type="button" onClick={() => setPage(i)} aria-label={`Shade page ${i + 1}`}
                    className={`h-10 w-10 rounded-md ${page === i ? "bg-olive text-cream" : "border border-olive"}`}>{i + 1}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-12 overflow-hidden rounded-2xl bg-ink mx-auto w-full max-w-4xl px-5 py-6 text-cream md:px-8 md:py-8">
            <img
              src={ctaBg}
              alt=""
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/45 to-ink/25"
            />
            <div className="relative z-10 flex flex-col gap-8 [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] md:flex-row md:items-center md:justify-center">
              <div className="max-w-2xl">
                <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">
                  Like <em className="text-olive-soft">{activeShade.name}</em>?
                </h3>
                <p className="mt-3 text-sm leading-[1.3] text-cream/90 md:text-base">
                  Ask us for a hand-finished sample board of {name} tinted to {activeShade.name}.
                  See how natural daylight and warm indoor lighting move across the mineral texture
                  in your own space before final application.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-center gap-5 [text-shadow:none]">
                <div className="relative isolate h-24 w-24 overflow-hidden rounded-full border border-cream/35 shadow-[0_10px_28px_rgb(0_0_0/0.45)]">
                  <img
                    src={pic(0)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 mix-blend-color"
                    style={{ background: activeShade.hex }}
                  />
                </div>
                <CornerButton size="compact" light href="#contact" className="text-cream">
                  Request a sample
                </CornerButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Downloads */}
      <section className="relative overflow-hidden bg-background pb-16 pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-sand to-transparent"
        />
        <div className="site-container relative z-10 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <Title label="Downloads" text="Sheets and" accent="guides" />
          <ul className="border-t border-olive/40">
            {downloads.map((d) => (
              <li key={d.name} className="flex items-center justify-between border-b border-olive/40 py-5">
                <span className="font-display text-2xl">{d.name}</span>
                {d.file ? (
                  <button
                    type="button"
                    onClick={() => setRequesting(true)}
                    className="text-xs uppercase tracking-[0.24em] text-olive-deep underline"
                  >
                    Download
                  </button>
                ) : (
                  <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Projects */}
      <section className="relative overflow-hidden bg-sand pb-16 pt-20 text-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75 mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
        >
          <img
            src="/assets/bg-texture.png"
            alt=""
            className="h-full w-full object-cover [filter:brightness(1.06)_contrast(1.25)]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-background to-transparent"
        />
        <div className="site-container relative z-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Title label="On real walls" text="Seen in" accent="spaces" />
            <CornerButton size="compact" href="/projects" className="shrink-0 self-end sm:self-auto sm:mb-1">
              View all projects
            </CornerButton>
          </div>
          <ul className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
            {featuredProjects.map((p) => (
              <li key={p.title} className="w-64 shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => setOpenProject(p)}
                  aria-label={`View ${p.title} gallery`}
                  className="group block w-full cursor-pointer text-center focus:outline-none"
                >
                  <div className="relative overflow-hidden rounded-b-xl rounded-t-full transition-shadow duration-500 group-hover:shadow-[0_14px_34px_rgb(0_0_0/0.16)] group-focus-visible:ring-2 group-focus-visible:ring-olive">
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/70 via-ink/10 to-transparent pb-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-cream">
                        View gallery
                      </span>
                    </span>
                  </div>
                  <p className="mt-3 font-display text-xl text-foreground transition-colors duration-300 group-hover:text-olive-deep">
                    {p.title}
                  </p>
                  {p.info && (
                    <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {p.info}
                    </p>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Journal */}
      <section className="relative overflow-hidden bg-background pb-16 pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-sand to-transparent"
        />
        <div className="site-container relative z-10">
          <Title label="Journal" text="Notes on" accent="lime" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.map((a, i) => (
              <article
                key={a.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-olive/15 bg-sand transition-shadow duration-500 hover:shadow-[0_14px_34px_rgb(0_0_0/0.12)]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={pic(i + 1)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-olive-deep">
                    {a.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-snug text-foreground">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {a.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {a.date}
                    </span>
                    <CornerButton as="span" size="compact" aria-disabled="true">
                      Read more
                    </CornerButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="relative overflow-hidden bg-sand pb-16 pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-background to-transparent"
        />
        <div className="site-container relative z-10 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <Title label="FAQs" text="Good to" accent="know" />
          <div>
            {faqs(name).map(([q, a], idx) => (
              <details key={q} className="group mb-3 rounded-2xl bg-background p-0 last:mb-0" open={idx === 0}>
                <summary className="flex cursor-pointer list-none justify-between gap-4 px-5 py-3 font-display text-xl">
                  {q}<span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="flex gap-2 px-5 pb-3 text-muted-foreground">
                  <span aria-hidden="true" className="shrink-0 text-olive-deep">→</span>
                  <span>{a}</span>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      {openProject && (
        <Lightbox
          item={{
            title: openProject.title,
            info: openProject.info,
            images: openProject.images,
          }}
          onClose={() => setOpenProject(null)}
          label="gallery"
          cta="Like this work?"
        />
      )}
      {requesting && <SampleRequestForm onClose={() => setRequesting(false)} />}
    </>
  );
}
