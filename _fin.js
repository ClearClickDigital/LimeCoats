const fs = require("fs");
const fd = fs.readFileSync("src/components/site/FinishDetail.tsx", "utf8");
console.log("icons larger (p-5, text-base, gap-4):", fd.includes("gap-4 rounded-lg border border-olive/25 bg-sand/60 p-5") && fd.includes("text-base leading-relaxed text-foreground"));
console.log("FeatureIcon default size (h-5 w-5 still) -> check:", fd.includes("className=\"mt-0.5 h-5 w-5"));
console.log("CTA centered mx-auto max-w-4xl:", fd.includes("rounded-2xl bg-ink mx-auto w-full max-w-4xl"));
console.log("CTA vertical padding reduced py-6 md:py-8:", fd.includes("px-5 py-6 text-cream md:px-8 md:py-8"));
console.log("CTA centered content md:justify-center:", fd.includes("md:flex-row md:items-center md:justify-center"));
console.log("pill removed:", !fd.includes("rounded-full border border-cream/25 bg-ink/50 px-4 py-2 text-xs text-cream backdrop-blur-xs"));
console.log("Request a sample still there:", fd.includes("Request a sample"));