import { n as require_jsx_runtime } from "../_libs/react.mjs";
import { r as Reveal } from "./Lightbox-DwQ6TkA2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageBanner-Clr56ATS.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Reusable full-bleed banner used by the Projects and About pages.
* The image is `object-cover` so it fills the frame without distortion; a dark
* tint keeps the overlaid type legible. `imagePosition` accepts any
* `object-position` value (e.g. "right center").
*/
function PageBanner({ label, heading, paragraph, image, imagePosition = "center", className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `relative isolate overflow-hidden bg-background ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: image,
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover",
				style: { objectPosition: imagePosition }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-black/70" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto flex min-h-[26rem] max-w-[100rem] flex-col justify-center px-6 pb-24 pt-24 md:px-12 md:pt-32",
				children: [
					label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-olive-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.32em]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
						})
					}) }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "max-w-4xl font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08] text-cream",
							children: heading
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg",
							children: paragraph
						})
					})
				]
			})
		]
	});
}
//#endregion
export { PageBanner as t };
