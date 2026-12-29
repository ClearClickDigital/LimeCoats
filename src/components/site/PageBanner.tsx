import Image from "next/image";
import { Reveal } from "./Reveal";

type PageBannerProps = {
  label?: string;
  heading: React.ReactNode;
  paragraph: string;
  image: string;
  imagePosition?: string;
  className?: string;
};

/**
 * Reusable full-bleed banner used by the Projects and About pages.
 * The image is `object-cover` so it fills the frame without distortion; a dark
 * tint keeps the overlaid type legible. `imagePosition` accepts any
 * `object-position` value (e.g. "right center").
 */
export function PageBanner({
  label,
  heading,
  paragraph,
  image,
  imagePosition = "center",
  className = "",
}: PageBannerProps) {
  return (
    <section className={`relative isolate overflow-hidden bg-background ${className}`}>
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        quality={82}
        className="object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="pointer-events-none absolute inset-0 bg-black/70" />
      <div className="relative mx-auto flex min-h-[26rem] max-w-[100rem] flex-col justify-center px-6 pb-24 pt-24 md:px-12 md:pt-32">
        {label ? (
          <Reveal>
            <div className="text-olive-soft">
              <p className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.32em]">
                <span>{label}</span>
              </p>
            </div>
          </Reveal>
        ) : null}
        <Reveal className="mt-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08] text-cream">
            {heading}
          </h1>
        </Reveal>
        <Reveal className="mt-6">
          <p className="max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">
            {paragraph}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
