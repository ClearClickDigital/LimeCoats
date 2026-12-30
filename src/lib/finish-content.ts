// SAMPLE content for every finish. Replace with real, verified details before launch.
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const attributes = [
  ["Where", "Interior walls (sample)"],
  ["Feel", "Hand-textured (sample)"],
  ["Base", "Lime and mineral pigment (sample)"],
];
export const features = [
  "Applied by hand in thin layers",
  "Subtle movement, never quite repeated",
  "Colour can be customised",
  "Sample: add a verified technical feature",
];
export const bestFor = [
  { name: "Living rooms", desc: "A warm, textured backdrop for everyday living." },
  { name: "Bedrooms", desc: "Soft, matte surfaces that feel restful." },
  { name: "Studios", desc: "Character that stands up well in photographs." },
  { name: "Feature walls", desc: "A focal point with depth and movement." },
];
export const pairs = [
  { name: "Wood", desc: "Warm grain softens the mineral surface." },
  { name: "Brass", desc: "A quiet metallic accent against a matte wall." },
  { name: "Stone", desc: "Natural veining that echoes the texture of lime." },
  { name: "Linen", desc: "Soft woven fabric that keeps a room calm." },
];
export const shades = [
  "#e8dfcb","#d9c9a8","#c8b18a","#b3956c","#9a7b55","#7d6344","#c9c6b8","#a9a794","#8a8a72","#6f7058","#55583f","#3d412f",
  "#e3c7b4","#cfa088","#b77a5e","#955b44","#d8b766","#b8943f","#b9c4c0","#8ea09e","#647a7c","#44585f","#8b857d","#4a453f",
].map((hex, i) => ({ name: `Sample shade ${String(i + 1).padStart(2, "0")}`, hex }));
export const downloads = [
  { name: "Brochure", file: "" },
  { name: "Company profile", file: "" },
  { name: "Lime benefits", file: "" },
  { name: "Specification sheet", file: "" },
];
export const articles = [
  {
    category: "Finish guide",
    title: "Choosing a lime finish",
    excerpt:
      "How natural light, room function and texture depth help determine whether a matte wash or burnished plaster suits your space best.",
    date: "Coming soon",
  },
  {
    category: "Care & upkeep",
    title: "Caring for a lime wall",
    excerpt:
      "Simple day-to-day cleaning habits and breathability tips to keep mineral-pigmented lime surfaces looking rich for decades.",
    date: "Coming soon",
  },
  {
    category: "Sampling",
    title: "Why see a sample first",
    excerpt:
      "Sample boards let you test tone and hand-trowelled movement against your own walls before final application begins.",
    date: "Coming soon",
  },
];
export const faqs = (name: string) => [
  [`What is the ${name} finish?`, "Sample answer: a short description of the finish and its look."],
  [`How is ${name} different from other finishes?`, "Sample answer: explain texture, sheen and application."],
  ["Can the colour be customised?", "Yes. Colours can be customised to the requirement."],
  ["Which spaces does it suit?", "Sample answer: list suitable rooms and any places to avoid."],
];
