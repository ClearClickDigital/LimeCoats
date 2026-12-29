const fs = require("fs");
const t = fs.readFileSync("src/components/site/FinishDetail.tsx", "utf8");
const i = t.indexOf('role="tablist"');
console.log(t.slice(i - 100, i + 900));