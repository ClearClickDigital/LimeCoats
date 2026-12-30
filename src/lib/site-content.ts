
/**
 * All page copy, lists and asset references in one place.
 *
 * Ported from the TanStack Start project. Vite static asset imports
 * (`import img from "@/assets/..."`) were replaced with public URLs pointing at
 * the optimised copies under public/assets (see scripts/optimize-assets.mjs).
 */

const asset = (file: string) => `/assets/${file}`;

const projectImages = (slug: string, ...files: string[]) =>
  files.map((file) => asset(`projects/${slug}/${file}`));

export const contact = {
  person: "Shruti Shah",
  phoneDisplay: "+91 84520 48245",
  phoneHref: "tel:+918452048245",
  email: "connect@limecoats.com",
  addressLines: ["33/H, Laxmi Industrial Estate,", "New Link Road, Andheri (W),", "Mumbai 400053"],
  instagramHandle: "@limecoats",
  instagramUrl: "https://www.instagram.com/limecoats/",
  legalName: "The Organic Paint LLP",
} as const;

export const socials = {
  facebook: { label: "Facebook", href: "https://www.facebook.com/limecoats" },
  instagram: {
    label: "Instagram",
    href: "https://www.instagram.com/limecoats/",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/limecoats/",
  },
  pinterest: {
    label: "Pinterest",
    href: "https://in.pinterest.com/limecoats/",
  },
} as const;

import { slugify } from "./finish-content";





export const clients = [
  {
    client: "Royal Opera",
    detail: "",
    category: "Commercial",
    description:
      "Sample: A commercial space finished in lime with a textured, light-filled interior.",
    images: projectImages(
      "royal-opera",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    client: "Akshar",
    detail: "Juhu Bungalow",
    category: "Residential",
    description: "Sample: A bungalow in Juhu with a calm lime palette and a textured entry wall.",
    images: projectImages("akshar", "01.webp", "02.webp", "03.webp", "04.webp"),
  },
  {
    client: "Amit Banka, Strategy, Finance and Growth at Collective Artist Network",
    detail: "Andheri (W)",
    category: "Commercial",
    description:
      "Sample: A studio and creative-space fit-out in Andheri, with a hand-dragged finish on a feature wall.",
    images: projectImages(
      "amit-banka",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
      "09.webp",
      "10.webp",
    ),
  },
  {
    client: "Mamta Kamtikar, CBO at Junglee Pictures",
    detail: "DB Woods",
    category: "Commercial",
    description:
      "Sample: A creative office in DB Woods with lime plaster walls and a hand-dragged accent.",
    images: projectImages("db-woods", "01.webp", "02.webp", "03.webp", "04.webp", "05.webp"),
  },
  {
    client: "Kajal Soni Studio",
    detail: "Dosti Elite, Sion",
    category: "Commercial",
    description: "Sample: A studio space in Sion with lime wash and a hand-drafted accent.",
    images: projectImages(
      "dosti-elite",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
    ),
  },
  {
    client: "ECO Tower",
    detail: "Goregaon",
    category: "Commercial",
    description:
      "Sample: A commercial space in Goregaon with lime wash and a stone-trimmed detail.",
    images: projectImages(
      "eco-tower-goregaon",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
    ),
  },
  {
    client: "Hanish Jani",
    detail: "Sejal Tower, Goregaon",
    category: "Commercial",
    description:
      "Sample: A commercial space in Goregaon with lime wash and a stone-trimmed detail.",
    images: projectImages("hanish-jani", "01.webp", "02.webp", "03.webp", "04.webp", "05.webp"),
  },
  {
    client: "Richa Sharma, Singer",
    detail: "Versova",
    category: "Residential",
    description:
      "Sample: A home in Versova with a muted lime palette and a softly textured feature wall.",
    images: projectImages(
      "richa-sharma",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    client: "Siddhesh Pandey, Veera Desai",
    detail: "",
    category: "Residential",
    description: "Sample: A residence with lime plastering and a soft textured feature wall.",
    images: projectImages(
      "siddesh-flooring",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    client: "Restaurant - The 90's Project",
    detail: "Kala Ghoda",
    category: "Commercial",
    description:
      "Sample: A restaurant in Kala Ghoda with lime plaster and a warm, hand-drafted accent wall.",
    images: projectImages(
      "the90s-kala-ghoda",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    client: "Sunil Manocha",
    detail: "Manali Apartments, Evershine Nagar, Malad (W)",
    category: "Residential",
    description:
      "Sample: An apartment in Malad with lime plaster and a soft textured feature wall.",
    images: projectImages("the-manochas", "01.webp", "02.webp", "03.webp", "04.webp"),
  },
] as const;

export const projects = [
  {
    title: "Royal Opera",
    info: "",
    images: projectImages(
      "royal-opera",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    title: "Akshar",
    info: "Juhu Bungalow",
    images: projectImages("akshar", "01.webp", "02.webp", "03.webp", "04.webp"),
  },
  {
    title: "Amit Banka",
    info: "Collective Artist Network · Andheri (W)",
    images: projectImages(
      "amit-banka",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
      "09.webp",
      "10.webp",
    ),
  },
  {
    title: "Mamta Kamtikar",
    info: "DB Woods",
    images: projectImages("db-woods", "01.webp", "02.webp", "03.webp", "04.webp", "05.webp"),
  },
  {
    title: "Kajal Soni Studio",
    info: "Dosti Elite, Sion",
    images: projectImages(
      "dosti-elite",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
    ),
  },
  {
    title: "ECO Tower",
    info: "Goregaon",
    images: projectImages(
      "eco-tower-goregaon",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
    ),
  },
  {
    title: "Hanish Jani",
    info: "Sejal Tower, Goregaon",
    images: projectImages("hanish-jani", "01.webp", "02.webp", "03.webp", "04.webp", "05.webp"),
  },
  {
    title: "Richa Sharma",
    info: "Singer · Versova",
    images: projectImages(
      "richa-sharma",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    title: "Siddhesh Pandey",
    info: "Veera Desai",
    images: projectImages(
      "siddesh-flooring",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    title: "Restaurant - The 90's Project",
    info: "Kala Ghoda",
    images: projectImages(
      "the90s-kala-ghoda",
      "01.webp",
      "02.webp",
      "03.webp",
      "04.webp",
      "05.webp",
      "06.webp",
      "07.webp",
      "08.webp",
    ),
  },
  {
    title: "Sunil Manocha",
    info: "Manali Apartments, Evershine Nagar, Malad (W)",
    images: projectImages("the-manochas", "01.webp", "02.webp", "03.webp", "04.webp"),
  },
] as { title: string; info: string; images: string[] }[];

export const testimonials = [
  {
    title: "Excellent Experience",
    quote:
      "Had a wonderful experience working with the team. They were professional, attentive and made sure everything was handled smoothly. Really happy with the overall experience.",
    name: "Akshar",
    media: { type: "video", src: asset("videos/akshar-juhu.mp4") },
  },
  {
    title: "Highly Professional Team",
    quote:
      "The team was extremely professional and approachable throughout. They understood our expectations, paid attention to every detail and delivered exactly what we were looking for.",
    name: "Amit Banka",
    media: { type: "video", src: asset("videos/amit-banka-raheja-classique.mp4") },
  },
  {
    title: "Great Attention to Detail",
    quote:
      "What impressed us most was their attention to detail and commitment to quality. Everything was handled with care, and the final outcome was truly satisfying.",
    name: "Capacite Infraprojects Ltd",
    media: { type: "video", src: asset("videos/capacite-infraprojects-chembur.mp4") },
  },
  {
    title: "Exceeded Expectations",
    quote:
      "From the initial conversation to the final delivery, everything went better than expected. The team was supportive, organised and genuinely committed to doing a great job.",
    name: "DB Woods",
    media: { type: "video", src: asset("videos/db-woods-goregaon.mp4") },
  },
  {
    title: "Smooth Experience",
    quote:
      "The entire process was seamless. Communication was clear, coordination was excellent and the team made sure everything was completed to our satisfaction.",
    name: "Dosti Elite",
    media: { type: "video", src: asset("videos/dosti-elite-sion.mp4") },
  },
  {
    title: "Quality Work",
    quote:
      "Really impressed with the quality of work and the dedication shown by the team. Their approach was thoughtful and professional, and the results speak for themselves.",
    name: "ECO Tower",
    media: { type: "video", src: asset("videos/eco-tower-goregaon.mp4") },
  },
  {
    title: "Great Team to Work With",
    quote:
      "Everyone we interacted with was helpful, patient and professional. They took the time to understand our requirements and made the entire experience enjoyable.",
    name: "Hanish Jani",
    media: { type: "video", src: asset("videos/hanish-jani-sejal-tower.mp4") },
  },
  {
    title: "Reliable and Efficient",
    quote:
      "An extremely reliable team that delivers on its commitments. Everything was well organised, timelines were respected and the overall experience was excellent.",
    name: "Richa Sharma",
    media: { type: "video", src: asset("videos/richa-sharma.mp4") },
  },
  {
    title: "Attention and Commitment",
    quote:
      "It's refreshing to work with a team that genuinely cares about quality. Their attention, dedication and willingness to go the extra mile made a real difference.",
    name: "Siddhesh Pandey",
    media: { type: "video", src: asset("videos/siddhesh-pandey-veera-desai.mp4") },
  },
  {
    title: "Very Satisfied",
    quote:
      "We are extremely pleased with the overall experience. The team was responsive, professional and attentive throughout. Would happily recommend them.",
    name: "The 90s Project",
    media: { type: "video", src: asset("videos/the-90s-project-kala-ghoda.mp4") },
  },
  {
    title: "Professional Approach",
    quote:
      "Great experience from beginning to end. The team was knowledgeable, understood our expectations and maintained a high standard of work throughout.",
    name: "Sunil Manocha",
    media: { type: "video", src: asset("videos/the-manochas-malad-west.mp4") },
  },
  {
    title: "Would Definitely Recommend",
    quote:
      "Really appreciate the effort and commitment put into the entire experience. Everything was handled professionally, and we couldn't be happier with the outcome.",
    name: "Chaudhary Garments",
    media: { type: "video", src: asset("videos/chaudhary-garments.mp4") },
  },
] as {
  title: string;
  quote: string;
  name: string;
  media: { type: "image" | "video"; src: string; poster?: string };
}[];

export type Artisan = {
  name: string;
  role: string;
  note: string;
  image?: string;
  linkedin?: string;
};

// Portraits are optimised copies of the original src/assets/company-employees
// PNGs (placeholder portraits until real team photos are supplied).
export const artisans: Artisan[] = [
  {
    name: "Artisan name",
    role: "Founder",
    note: "Short introduction to be supplied.",
    image: asset("artisans/01.webp"),
  },
  {
    name: "Artisan name",
    role: "Master plasterer",
    note: "Short introduction to be supplied.",
    image: asset("artisans/02.webp"),
  },
  {
    name: "Artisan name",
    role: "Design consultant",
    note: "Short introduction to be supplied.",
    image: asset("artisans/03.webp"),
  },
  {
    name: "Artisan name",
    role: "Project lead",
    note: "Short introduction to be supplied.",
    image: asset("artisans/04.webp"),
  },
];
export const distinctions = [
  {
    title: "Bespoke artistry",
    text: "Every surface is applied by hand, so no two walls are quite the same.",
  },
  {
    title: "End-to-end service",
    text: "One team, from the first consultation through to aftercare.",
  },
  {
    title: "Eco-first approach",
    text: "Natural, mineral materials chosen before anything synthetic.",
  },
  {
    title: "European-grade materials",
    text: "Premium lime and pigments, selected for depth and longevity.",
  },
] as const;

export const benefits = [
  {
    key: "breathable",
    title: "Breathable",
    text: "Moisture escapes freely, so there is no trapped damp, peeling or mould.",
  },
  {
    key: "eco",
    title: "Eco friendly",
    text: "Natural minerals that reabsorb carbon dioxide while curing, with zero plastic waste.",
  },
  {
    key: "lasting",
    title: "Long lasting",
    text: "Bonds into the wall through natural carbonation. Not just a coating.",
  },
  {
    key: "healthy",
    title: "Healthy",
    text: "Zero VOC, toxin-free and naturally antibacterial.",
  },
] as const;

export type BenefitKey = (typeof benefits)[number]["key"];

export const finishes = [
  {
    name: "Colour Wash",
    image: asset("finish-colour-wash.webp"),
    note: "Translucent layers with soft, cloudy movement.",
  },
  {
    name: "Stucco",
    image: asset("finish-stucco.webp"),
    note: "A fine, matte plaster with a quiet mineral grain.",
  },
  {
    name: "Venetian",
    image: asset("finish-venetian.webp"),
    note: "Burnished by trowel to a deep, marble-like polish.",
  },
  {
    name: "Pearl Silk",
    image: asset("finish-pearl-silk.webp"),
    note: "A silky surface that shifts gently with the light.",
  },
  {
    name: "Stone",
    image: asset("finish-stone.webp"),
    note: "The grain and weight of natural stone, without the joints.",
  },
  {
    name: "Concrete",
    image: asset("finish-concrete.webp"),
    note: "A raw, cast look with the warmth of lime.",
  },
  {
    name: "Metallic",
    image: asset("finish-metallic.webp"),
    note: "Mineral colour layered with a patinated, metallic glow.",
  },
  {
    name: "Pitted",
    image: asset("finish-pitted.webp"),
    note: "A smooth surface scattered with small natural pits.",
  },
  {
    name: "Drag",
    image: asset("finish-drag.webp"),
    note: "Hand-dragged lines that give the wall a vertical rhythm.",
  },
  {
    name: "Travertine",
    image: asset("finish-travertine.webp"),
    note: "Banded layers and fine voids, like cut travertine.",
  },
  {
    name: "Terrazzo Flooring",
    image: asset("finish-terrazzo.webp"),
    note: "Stone chips set in a honed, speckled floor.",
  },
  {
    name: "Flooring",
    image: asset("finish-flooring.webp"),
    note: "A seamless floor, poured and finished without joints.",
  },
  {
    name: "Rough Concrete",
    image: asset("finish-concrete.webp"),
    note: "A coarse, exposed concrete with a hand-finished texture.",
  },
  {
    name: "Rough Stone Finish",
    image: asset("finish-stone.webp"),
    note: "A roughened stone-like finish with a natural, uneven surface.",
  },
  {
    name: "Smooth Concrete",
    image: asset("finish-concrete.webp"),
    note: "A fine, smooth concrete finish with a quiet mineral sheen.",
  },
  {
    name: "Decorative Silk",
    image: asset("silver-silk.webp"),
    note: "A silky, decorative finish with a soft sheen and subtle movement.",
  },
] as const;
export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Finishes",
    href: "/finishes",
    children: finishes.map((f) => ({ label: f.name, href: `/finishes/${slugify(f.name)}` })),
  },
  { label: "Projects", href: "/projects" },
  { label: "Partnership", href: "/partnership" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const reels = [
  { image: asset("reels/dhpphmkbfdk.webp"), url: "https://www.instagram.com/reel/DhPPHMkBFdk/" },
  { image: asset("reels/dgxlou7go-m.webp"), url: "https://www.instagram.com/reel/DgxLoU7go-m/" },
  { image: asset("reels/dgt186muqkm.webp"), url: "https://www.instagram.com/reel/Dgt186muQKM/" },
  { image: asset("reels/dght99vhi3h.webp"), url: "https://www.instagram.com/reel/Dght99VhI3H/" },
  { image: asset("reels/dgcnebimviy.webp"), url: "https://www.instagram.com/reel/DgcnEBiMvIy/" },
  { image: asset("reels/dgxdepbmnao.webp"), url: "https://www.instagram.com/reel/DgXdEpBMNao/" },
  { image: asset("reels/dgsqhdfzxdf.webp"), url: "https://www.instagram.com/reel/DgSQhDFzxDF/" },
  { image: asset("reels/dgh1srlsead.webp"), url: "https://www.instagram.com/reel/DgH1sRLsEAd/" },
  { image: asset("reels/dgae2t2syzf.webp"), url: "https://www.instagram.com/reel/DgAe2T2sYzF/" },
  { image: asset("reels/df6tf1dbxto.webp"), url: "https://www.instagram.com/reel/Df6TF1dBXtO/" },
];

