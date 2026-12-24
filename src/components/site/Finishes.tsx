import { useState } from "react";
import { finishes } from "@/lib/site-content";
import { CornerButton } from "./CornerButton";
import { Lightbox } from "./Lightbox";

const files = import.meta.glob(
  "@/assets/textures/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
) as Record<string, string>;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const imagesFor = (name: string) =>
  Object.keys(files)
    .filter((path) => slug(path.split("/").at(-2)!) === slug(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => files[path]!);

type Item = { name: string; description: string; images: string[] };

const PER_PAGE = 5;
const CARD = 35; // card width, % of the stage
const STEP = 16.25; // distance between card left edges, %
const DROP = 9; // height lost per step away from the raised card, %

export function Finishes() {
  const [open, setOpen] = useState<Item | null>(null);
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(PER_PAGE - 1);

  const items: Item[] = finishes
    .map((f) => ({
      name: f.name,
      description: f.note,
      images: imagesFor(f.name),
    }))
    .filter((f) => f.images.length > 0);

  const pages = Math.ceil(items.length / PER_PAGE);
  const group = items.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const raised = Math.min(active, group.length - 1);
  // centres a last page that has fewer than five cards
  const offset = (100 - CARD - STEP * (group.length - 1)) / 2;

  const turn = (d: number) => {
    setPage((p) => (p + d + pages) % pages);
    setActive(0);
  };

  const arrow =
    "h-11 w-11 rounded-md bg-olive text-2xl text-cream hover:opacity-80";

  const details = (item: Item) => (
    <>
      <span className="self-start text-xs">
        {item.images.length} {item.images.length === 1 ? "variant" : "variants"}
      </span>
      <span className="mt-auto font-display text-xl leading-tight lg:text-2xl">
        {item.name}
      </span>
      <span className="mt-1 text-xs leading-snug text-white/85 lg:text-sm">
        {item.description}
      </span>
      <CornerButton
        as="span"
        size="compact"
        light
        className="self-start"
        onClick={() => setOpen(item)}
      >
        View variants
      </CornerButton>
    </>
  );

  return (
    <section
      id="finishes"
      className="relative bg-sand pt-12 md:pt-16 pb-16 md:pb-20"
    >
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <div className="text-center">
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-none">
            Our <em className="text-olive-deep">finishes.</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Every finish is made with natural lime and mineral pigments, and
            applied by hand to suit your space.
            <br className="hidden md:block" /> Colours can be customised to the
            requirement. Choose a finish to see its variants.
          </p>
        </div>

        {/* Tablet and desktop: overlapping stack */}
        <div className="relative mx-auto mt-12 hidden aspect-[848/376] max-w-[68rem] md:block">
          {group.map((item, i) => {
            const distance = Math.abs(i - raised);
            return (
              <button
                key={item.name}
                type="button"
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setActive(i)
                }
                onFocus={(e) =>
                  e.currentTarget.matches(":focus-visible") && setActive(i)
                }
                // touch: first tap raises a card, second tap opens it
                onClick={() => (i === raised ? setOpen(item) : setActive(i))}
                aria-label={`View ${item.name} variants`}
                className="group absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-xl text-left shadow-[0_0_18px_rgb(0_0_0/0.28)] transition-[height] duration-[400ms] ease-out motion-reduce:transition-none"
                style={{
                  left: `${offset + i * STEP}%`,
                  width: `${CARD}%`,
                  height: `${100 - distance * DROP}%`,
                  zIndex: 10 - distance,
                }}
              >
                <img
                  src={item.images[0]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className={`absolute inset-0 flex flex-col bg-[linear-gradient(to_bottom,rgb(0_0_0/0.35)_0%,transparent_18%,transparent_52%,rgb(0_0_0/0.55)_72%,rgb(0_0_0/0.8)_100%)] p-4 text-white opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-5 ${
                    i === raised ? "[@media(hover:none)]:opacity-100" : ""
                  }`}
                >
                  {details(item)}
                </span>
              </button>
            );
          })}
        </div>

        {pages > 1 && (
          <div className="mt-8 hidden items-center justify-center gap-5 md:flex">
            <button
              type="button"
              onClick={() => turn(-1)}
              aria-label="Previous finishes"
              className={arrow}
            >
              ‹
            </button>
            <span
              aria-live="polite"
              className="text-xs uppercase tracking-[0.24em] text-muted-foreground"
            >
              {page + 1} / {pages}
            </span>
            <button
              type="button"
              onClick={() => turn(1)}
              aria-label="Next finishes"
              className={arrow}
            >
              ›
            </button>
          </div>
        )}

        {/* Mobile: swipeable row */}
        <ul className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 md:hidden">
          {items.map((item) => (
            <li key={item.name} className="w-[78%] shrink-0 snap-center">
              <button
                type="button"
                onClick={() => setOpen(item)}
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl text-left"
              >
                <img
                  src={item.images[0]}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex flex-col bg-[linear-gradient(to_bottom,rgb(0_0_0/0.35)_0%,transparent_18%,transparent_52%,rgb(0_0_0/0.55)_72%,rgb(0_0_0/0.8)_100%)] p-4 text-white">
                  {details(item)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <Lightbox
          item={{
            title: open.name,
            info: open.description,
            images: open.images,
          }}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
