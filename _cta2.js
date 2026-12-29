const fs = require("fs");
const t = fs.readFileSync("src/components/site/FinishDetail.tsx", "utf8");
const c = t.indexOf("rounded-2xl bg-ink px-5 py-8");
console.log(t.slice(c + 700, c + 2200));