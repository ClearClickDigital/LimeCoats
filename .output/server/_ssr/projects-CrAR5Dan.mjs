import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, t as require_react } from "../_libs/react.mjs";
import { t as CornerButton } from "./CornerButton-BLJOpAsY.mjs";
import { a as SiteFooter, c as clients, i as SectionLabel, n as Lightbox, o as SiteHeader, r as Reveal } from "./SiteHeader-CT2FrXAd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects-CrAR5Dan.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var about_niche_wall_default = "/assets/about-niche-wall-BX37PbwJ.jpg";
var FILTERS = [
	{
		key: "all",
		label: "All projects"
	},
	{
		key: "Residential",
		label: "Residential"
	},
	{
		key: "Commercial",
		label: "Commercial"
	}
];
var PAGE_SIZE = 9;
function ProjectsPage() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [visible, setVisible] = (0, import_react.useState)(PAGE_SIZE);
	const [open, setOpen] = (0, import_react.useState)(null);
	const shown = clients.filter((c) => filter === "all" || c.category === filter);
	const page = shown.slice(0, visible);
	const remaining = shown.length - visible;
	const chooseFilter = (next) => {
		setFilter(next);
		setVisible(PAGE_SIZE);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "projects-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative isolate overflow-hidden bg-background",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: about_niche_wall_default,
						alt: "",
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-black/70" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto flex min-h-[22rem] max-w-[100rem] flex-col justify-center px-6 pb-24 pt-24 md:px-12 md:pt-32",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-olive-soft",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
									index: "",
									children: "Our projects"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 max-w-4xl font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08] text-cream",
								children: ["Our ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "text-olive-soft",
									children: "Projects"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg",
								children: "A look at the walls we have finished in lime and natural minerals."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-background py-16 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[100rem] px-6 md:px-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full justify-center text-olive-deep",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
									index: "",
									children: "Selected work"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]",
								children: [
									"Homes, studios and",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-olive-soft",
										children: "restaurants"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							className: "mt-10 flex flex-wrap items-center justify-center gap-3",
							children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => chooseFilter(f.key),
								"aria-pressed": filter === f.key,
								className: `rounded-md px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors ${filter === f.key ? "bg-ink text-cream" : "bg-olive text-cream hover:bg-olive-deep"}`,
								children: f.label
							}, f.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							className: "mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
							children: page.map((c, i) => {
								const images = c.images;
								images.length;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setOpen(c),
									"aria-label": `View ${c.client} variants`,
									className: "group relative block overflow-hidden rounded-xl bg-card p-3 text-left shadow-[0_0_18px_rgb(0_0_0/0.28)] transition-shadow hover:shadow-[0_0_28px_rgb(0_0_0/0.35)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative aspect-[4/3] overflow-hidden rounded-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: images[0],
											alt: c.client,
											loading: "lazy",
											className: "h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06]"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex flex-col items-center gap-1 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-2xl leading-tight text-foreground",
												children: c.client
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground",
												children: c.detail
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 text-sm leading-relaxed text-muted-foreground",
												children: c.description
											})
										]
									})]
								}, `${c.client}-${i}`);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 flex justify-center",
							children: remaining > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
								onClick: () => setVisible((n) => n + PAGE_SIZE),
								children: "Load more"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-sm text-muted-foreground",
								children: "You have reached the end of the list."
							})
						})
					]
				})
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
				item: {
					title: open.client,
					info: `${open.detail} ${open.description}`.trim(),
					images: [...open.images]
				},
				onClose: () => setOpen(null),
				label: "gallery",
				cta: "Like this work?"
			})
		]
	});
}
function ProjectsRoute() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectsPage, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
//#endregion
export { ProjectsRoute as component };
