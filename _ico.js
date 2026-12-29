const fs = require("fs");
const t = fs.readFileSync("src/components/site/FinishDetail.tsx", "utf8");
// Key features grid
const k = t.indexOf("grid grid-cols-1 gap-3 sm:grid-cols-2");
console.log("=== KEY FEATURES ===");
console.log(t.slice(k - 200, k + 800));
console.log("\n\n=== CTA ===");
const c = t.indexOf("rounded-2xl bg-ink");
console.log(t.slice(c - 200, c + 1200));