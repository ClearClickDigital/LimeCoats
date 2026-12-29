import Image from "next/image";
import { contact, reels } from "@/lib/site-content";
import { Reveal } from "./Reveal";

function Tile({ index, className = "" }: { index: number; className?: string }) {
  const reel = reels[index];
  if (!reel) return null;
  return (
    <a
      href={reel.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch reel ${index + 1} on Instagram`}
      className={`group relative block aspect-[9/14] overflow-hidden rounded-xl lg:aspect-auto ${className}`}
    >
      <Image
        src={reel.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 20vw, 50vw"
        loading="lazy"
        decoding="async"
        className="object-cover transition duration-500 group-hover:brightness-75 group-focus-visible:brightness-75 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
      />
      <svg
        viewBox="0 0 12 14"
        aria-hidden="true"
        className="absolute right-3 top-3 h-4 w-4 text-white drop-shadow"
        fill="currentColor"
      >
        <path d="M0 0 L12 7 L0 14 Z" />
      </svg>
    </a>
  );
}

export function Reels() {
  return (
    <section id="reels" className="bg-background py-12 md:py-16">
      <Reveal>
        <div className="mx-auto max-w-[100rem] px-6 md:px-12">
          <div className="grid grid-cols-2 gap-1.5 lg:h-[calc(100svh-var(--header-h))] lg:min-h-[44rem] lg:grid-cols-5 lg:grid-rows-2 lg:gap-2">
            <div className="order-first col-span-2 grid min-h-0 grid-cols-2 gap-1.5 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-2">
              <Tile index={8} className="lg:min-h-0 lg:flex-1" />
              <div className="order-first col-span-2 flex shrink-0 flex-col items-center gap-3 bg-primary px-6 py-8 text-center text-primary-foreground lg:order-none rounded-xl">
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-olive-soft">
                  Instagram reels
                </p>
                <h2 className="font-display text-[clamp(1.8rem,2.4vw,2.6rem)] font-light leading-none">
                  Walls in <em className="text-olive-soft">the making.</em>
                </h2>
                <p className="max-w-xs text-sm leading-[1.2] text-cream/75">
                  Trowel work, fresh finishes and site visits. Follow the process on Instagram.
                </p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xl italic underline decoration-olive-soft underline-offset-8"
                >
                  {contact.instagramHandle}
                </a>
              </div>
              <Tile index={9} className="lg:min-h-0 lg:flex-1" />
            </div>

            {reels.slice(0, 8).map((_, i) => (
              <Tile key={i} index={i} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
