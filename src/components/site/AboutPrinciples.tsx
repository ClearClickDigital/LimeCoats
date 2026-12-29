import projectLines from "@/assets/project-lines.png";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./Brand";
import { CornerArt } from "./CornerArt";
import { PrincipleIcon } from "./PrincipleIcons";

const principles = [
  {
    title: "Artistry",
    text: "Every wall is finished by hand, so the movement, depth and texture are never quite repeated.",
  },
  {
    title: "Sustainability",
    text: "Natural lime and mineral pigments that reabsorb carbon dioxide as they cure.",
  },
  {
    title: "Excellence",
    text: "Premium European-grade materials, chosen for depth of colour and a long life.",
  },
  {
    title: "Trust",
    text: "A clear process and one team with you, from the first consultation to aftercare.",
  },
];

export function AboutPrinciples() {
  return (
    <section className="relative overflow-hidden bg-sand py-16 md:py-20">
      {/* Home-page blending (like Projects.tsx): mask the line texture directly so edges stay pure sand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundColor: "#B8943F",
            maskImage: `url(${projectLines})`,
            WebkitMaskImage: `url(${projectLines})`,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          }}
        />
      </div>
      {/* Single clean top fade matching AboutStory (bg-background); bottom stays pure sand for AboutArtisans */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-15 bg-gradient-to-b from-background to-transparent"
      />
      {/*
      BACKUP: previous blend (unmasked texture + dual h-20 fades)
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundColor: "#B8943F",
          maskImage: `url(${projectLines})`,
          WebkitMaskImage: `url(${projectLines})`,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-sand to-transparent"
      />
      */}

      <div className="relative mx-auto max-w-[88rem] px-6 md:px-12">
        <Reveal blur>
          <div className="max-w-4xl">
            <div className="text-olive-deep">
              <SectionLabel index="">What we stand for</SectionLabel>
            </div>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-light leading-tight">
              Limecoats is built on a <em>simple idea</em>
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
              <span className="font-sans text-olive-deep">&ldquo;a wall should do more than hold paint.</span>{" "}
              It should breathe, last and feel made for you.&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div
                className={`group relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-2xl bg-card/70 p-6 shadow-[0_10px_30px_rgb(0_0_0/0.08)] backdrop-blur-sm transition-colors duration-400 ease-out hover:bg-ink hover:text-cream lg:rounded-t-full lg:rounded-b-2xl ${
                  i === 1 || i === 3 ? "lg:mt-8" : ""
                }`}
              >
                {/* Icon near the top (no outline), sized up and sitting a little lower */}
                <div className="mt-8 flex justify-center">
                  <PrincipleIcon index={i} />
                </div>
                <div className="mt-auto flex flex-col items-center pb-14 text-center">
                  <h3 className="mt-6 font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
                </div>

                {/* CornerArt corners fade in at the bottom on hover, inside fixed wrappers */}
                <div className="pointer-events-none absolute bottom-3 left-3 h-7 w-9 overflow-hidden">
                  <CornerArt className="h-full w-full -scale-y-100 opacity-0 max-lg:hidden transition-opacity duration-400 ease-out group-hover:opacity-100 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="pointer-events-none absolute bottom-3 right-3 h-7 w-9 overflow-hidden">
                  <CornerArt className="h-full w-full rotate-180 opacity-0 max-lg:hidden transition-opacity duration-400 ease-out group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}