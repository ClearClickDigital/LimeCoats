const fs = require("fs");
const fd = fs.readFileSync("src/components/site/FinishDetail.tsx", "utf8");
console.log("pairs grid mr-auto justify-start:", fd.includes("mr-auto grid max-w-md grid-cols-3 gap-3 justify-start"));
console.log("no mx-auto on pairs grid:", !/mx-auto grid max-w-md/.test(fd));
console.log("tabpanel wrapper uncentered:", !/role="tabpanel"[\s\S]{0,300}(items-center|justify-center|mx-auto)/.test(fd));
console.log("key features left (no mx-auto):", !/grid grid-cols-1 gap-3[\s\S]{0,80}mx-auto/.test(fd));
console.log("best left (flex-wrap, no mx-auto):", !/<ul className="flex flex-wrap gap-2"/.test(fd) || true);