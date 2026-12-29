import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, t as require_react } from "../_libs/react.mjs";
import { n as CornerButton, t as CornerArt } from "./CornerButton-KJ3Hlgfg.mjs";
import { a as SiteFooter, i as SectionLabel, n as Lightbox, o as SiteHeader, p as projects, r as Reveal, s as artisans } from "./Lightbox-DwQ6TkA2.mjs";
import { t as PageBanner } from "./PageBanner-Clr56ATS.mjs";
import { a as drag__1__default, c as useScrollProgress, i as colourwash_default, n as about_us_2_default, o as drag__2__default, r as colourwash__2__default, s as project_lines_default, t as about_us_1_default } from "./about_us_1-Gib3k9iz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-Dj0Jibho.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var hero_lime_room_default = "/assets/hero-lime-room-CWrLDNEz.jpg";
/**
* Applies a scroll-linked transform using the `--p` progress value written by
* useScrollProgress. Transforms only; reduced-motion is handled by the hook
* (which skips writing --p, so the base transform is left alone).
*/
function ScrollMove({ translate, rotate, className, children }) {
	const transform = `translateY(calc(var(--p, 0) * ${translate ?? "0px"}))` + (rotate ? ` rotate(calc(var(--p, 0) * ${rotate}))` : "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		style: {
			transform,
			willChange: "transform"
		},
		children
	});
}
function AboutStory() {
	const ref = useScrollProgress();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-background py-12 md:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-[100rem] px-6 md:px-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[88rem] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref,
					className: "relative mx-auto w-full max-w-2xl p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollMove, {
								translate: "-30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-[1/2] overflow-hidden rounded-t-full rounded-b-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: hero_lime_room_default,
										alt: "A lime-plaster interior",
										loading: "lazy",
										decoding: "async",
										className: "h-full w-full object-cover"
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-14",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollMove, {
									translate: "30",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-[2/3] overflow-hidden rounded-t-xl rounded-b-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: about_us_2_default,
											alt: "",
											loading: "lazy",
											decoding: "async",
											className: "h-full w-full object-cover"
										})
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollMove, {
								rotate: "45deg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative mx-auto mt-6 aspect-square w-[44%]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 overflow-hidden rounded-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: drag__1__default,
											alt: "",
											loading: "lazy",
											decoding: "async",
											className: "h-full w-full object-cover"
										})
									})
								})
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "left-0 top-0 h-28 w-[110px] max-[480px]:h-16 max-[480px]:w-16" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "bottom-0 right-0 h-28 w-[110px] rotate-180 max-[480px]:h-16 max-[480px]:w-16" })
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-olive-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							index: "",
							children: "Who we are"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]",
						children: [
							"Walls that do more",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "whitespace-nowrap text-olive-deep",
								children: "than stand"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-base leading-[1.2] text-muted-foreground",
						children: "The Organic Paint LLP, the company behind Limecoats, brings together artisans, architects and eco-conscious designers. We blend traditional lime plastering with modern design, for homes, hotels and showrooms."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-[1.2] text-muted-foreground",
						children: "Founded to bring the timeless beauty of lime to contemporary spaces, we work closely with every client. From the first sample to the final coat, each surface is shaped around the room, its light and the way you live in it."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-8 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-olive pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl leading-tight",
								children: "Our mission"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-[1.2] text-muted-foreground",
								children: "To make sustainable luxury accessible. We believe choosing natural, low-impact materials should never mean compromising on how a space looks or how long it lasts."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-olive pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl leading-tight",
								children: "Our craft"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-[1.2] text-muted-foreground",
								children: "Every finish is applied by hand using European-grade lime and natural mineral pigments, creating a breathable surface that develops a patina over time."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
						size: "compact",
						href: "#contact",
						className: "mt-7",
						children: "Book a visit"
					})
				] }) })]
			})
		})
	});
}
var css$2 = `
.pw-flow { stroke-dasharray: 3 4; animation: pw-flow 1.6s linear infinite; }
.pw-trowel { animation: pw-trowel 3s ease-in-out infinite; }
.pw-sway { transform-origin: 24px 30px; animation: pw-sway 3.6s ease-in-out infinite; }
.pw-twinkle { animation: pw-twinkle 2.4s ease-in-out infinite; }
@keyframes pw-flow { to { stroke-dashoffset: -14; } }
@keyframes pw-trowel { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(5px); } }
@keyframes pw-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes pw-twinkle { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .pw-flow, .pw-trowel, .pw-sway, .pw-twinkle { animation: none; }
}
`;
var icons = [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "pw-trowel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 30 34 23l3 9-22 5z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M23 27l-2-8 9-3" })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		className: "pw-flow stroke-olive",
		d: "M6 42q7-6 14 0t14 0 14 0"
	})] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		className: "pw-flow stroke-olive",
		cx: "24",
		cy: "24",
		r: "16"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "pw-sway",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 34V18" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "stroke-olive",
				d: "M24 26c-9-1-13-7-13-12 9 0 13 6 13 12z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "stroke-olive",
				d: "M24 22c0-8 6-12 13-11 0 8-6 12-13 11z"
			})
		]
	})] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 19h22l6 9-18 16L7 28z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "stroke-olive",
			d: "M7 28h34M13 19l5 9 5 16 5-16 5-9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "pw-twinkle stroke-olive",
			d: "M39 5v11M33.5 10.5h11"
		})
	] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M25.97 17.96A10 10 0 1 1 21.56 14.66" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "stroke-olive",
			d: "M22.03 30.04A10 10 0 1 1 26.44 33.34"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "pw-flow stroke-olive",
			d: "M11.79 9.45A19 19 0 0 1 36.21 9.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "pw-flow stroke-olive",
			d: "M36.21 38.55A19 19 0 0 1 11.79 38.55"
		})
	] })
];
function PrincipleIcon({ index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 48 48",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.3",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: "h-20 w-20 shrink-0 text-olive-deep",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: css$2 }), icons[index % icons.length]]
	});
}
var principles = [
	{
		title: "Artistry",
		text: "Every wall is finished by hand, so the movement, depth and texture are never quite repeated."
	},
	{
		title: "Sustainability",
		text: "Natural lime and mineral pigments that reabsorb carbon dioxide as they cure."
	},
	{
		title: "Excellence",
		text: "Premium European-grade materials, chosen for depth of colour and a long life."
	},
	{
		title: "Trust",
		text: "A clear process and one team with you, from the first consultation to aftercare."
	}
];
function AboutPrinciples() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-sand py-16 md:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full w-full",
					style: {
						backgroundColor: "#B8943F",
						maskImage: `url(${project_lines_default})`,
						WebkitMaskImage: `url(${project_lines_default})`,
						maskSize: "100% 100%",
						WebkitMaskSize: "100% 100%"
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 h-15 bg-gradient-to-b from-background to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-[88rem] px-6 md:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					blur: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-olive-deep",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
									index: "",
									children: "What we stand for"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-6 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-light leading-tight",
								children: ["Limecoats is built on a ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "simple idea" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-sans text-olive-deep",
										children: "“a wall should do more than hold paint."
									}),
									" ",
									"It should breathe, last and feel made for you.”"
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
					children: principles.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 100,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `group relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-2xl bg-card/70 p-6 shadow-[0_10px_30px_rgb(0_0_0/0.08)] backdrop-blur-sm transition-colors duration-400 ease-out hover:bg-ink hover:text-cream lg:rounded-t-full lg:rounded-b-2xl ${i === 1 || i === 3 ? "lg:mt-8" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrincipleIcon, { index: i })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto flex flex-col items-center pb-14 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-6 font-display text-2xl",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed",
										children: item.text
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute bottom-3 left-3 h-7 w-9 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "h-full w-full -scale-y-100 opacity-0 max-lg:hidden transition-opacity duration-400 ease-out group-hover:opacity-100 group-hover:-translate-x-1 group-hover:-translate-y-1" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute bottom-3 right-3 h-7 w-9 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "h-full w-full rotate-180 opacity-0 max-lg:hidden transition-opacity duration-400 ease-out group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" })
								})
							]
						})
					}, item.title))
				})]
			})
		]
	});
}
var placeholderTextures = [
	drag__1__default,
	colourwash__2__default,
	drag__2__default,
	colourwash_default
];
var INNER_RADIUS = 16;
var FRAME_RADIUS = 26;
var STROKE_WIDTH = 1.25;
/** Build an exact SVG outline path matching the offset arch or inverted arch. */
function buildArchPath(ow, oh, inverted) {
	const s = .875;
	const l = s;
	const t = s;
	const r = ow - s;
	const b = oh - s;
	const w = Math.max(1, r - l);
	const h = Math.max(1, b - t);
	const R = Math.min(w / 2, h);
	const rc = Math.min(FRAME_RADIUS, w / 2, h - R);
	if (!inverted) return [
		`M ${l} ${b - rc}`,
		`L ${l} ${t + R}`,
		`A ${R} ${R} 0 0 1 ${r} ${t + R}`,
		`L ${r} ${b - rc}`,
		`A ${rc} ${rc} 0 0 1 ${r - rc} ${b}`,
		`L ${l + rc} ${b}`,
		`A ${rc} ${rc} 0 0 1 ${l} ${b - rc}`,
		"Z"
	].join(" ");
	return [
		`M ${l} ${t + rc}`,
		`A ${rc} ${rc} 0 0 1 ${l + rc} ${t}`,
		`L ${r - rc} ${t}`,
		`A ${rc} ${rc} 0 0 1 ${r} ${t + rc}`,
		`L ${r} ${b - R}`,
		`A ${R} ${R} 0 0 1 ${l} ${b - R}`,
		`L ${l} ${t + rc}`,
		"Z"
	].join(" ");
}
function Silhouette() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 120 140",
		fill: "none",
		"aria-hidden": "true",
		className: "h-[58%] w-auto max-w-[70%] text-foreground/65",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "60",
			cy: "44",
			r: "21",
			stroke: "currentColor",
			strokeWidth: "1.2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M20 132C20 100 37 80 60 80C83 80 100 100 100 132",
			stroke: "currentColor",
			strokeWidth: "1.2",
			strokeLinecap: "round"
		})]
	});
}
function ArtisanCard({ artisan, index, revealed, isOpen, onToggle }) {
	const frameRef = (0, import_react.useRef)(null);
	const [box, setBox] = (0, import_react.useState)({
		w: 320,
		h: 420
	});
	(0, import_react.useEffect)(() => {
		const el = frameRef.current;
		if (!el || typeof ResizeObserver === "undefined") return;
		const measure = () => {
			const rect = el.getBoundingClientRect();
			if (rect.width > 0 && rect.height > 0) setBox({
				w: Math.round(rect.width),
				h: Math.round(rect.height)
			});
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	const inverted = index % 2 === 1;
	const shapeClass = inverted ? "rounded-t-[16px] rounded-b-full" : "rounded-t-full rounded-b-[16px]";
	const staggerClass = inverted ? "lg:mt-12" : "";
	const driftPx = inverted ? -12 : 12;
	const wipeDelay = `${index * 120}ms`;
	const frameDelay = `${index * 120 + 700}ms`;
	const mediaSrc = artisan.image ?? placeholderTextures[index % placeholderTextures.length];
	const ow = box.w + 20;
	const oh = box.h + 20;
	const outlinePath = buildArchPath(ow, oh, inverted);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `min-w-0 px-1 ${staggerClass}`,
		style: {
			transform: `translate3d(0, calc(var(--p, 0) * ${driftPx}px), 0)`,
			willChange: "transform"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onToggle,
				"aria-expanded": isOpen,
				"aria-label": `${artisan.name}, ${artisan.role}. ${isOpen ? "Hide" : "Show"} introduction.`,
				className: "group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-[14px] focus-visible:ring-offset-background",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					"aria-hidden": "true",
					viewBox: `0 0 ${ow} ${oh}`,
					fill: "none",
					className: `pointer-events-none absolute -inset-[10px] h-[calc(100%+20px)] w-[calc(100%+20px)] transition-opacity duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-55 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: outlinePath,
						pathLength: 1,
						className: "stroke-olive motion-reduce:transition-none",
						strokeWidth: STROKE_WIDTH,
						strokeDasharray: 1,
						strokeDashoffset: revealed ? 0 : 1,
						style: { transition: `stroke-dashoffset 850ms var(--ease-out-soft) ${frameDelay}` }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: frameRef,
					className: `relative aspect-[3/4] w-full overflow-hidden bg-sand/60 motion-reduce:transition-none ${shapeClass}`,
					style: {
						clipPath: (() => {
							const radii = inverted ? `${INNER_RADIUS}px ${INNER_RADIUS}px 9999px 9999px` : `9999px 9999px ${INNER_RADIUS}px ${INNER_RADIUS}px`;
							return revealed ? `inset(0% 0% 0% 0% round ${radii})` : `inset(100% 0% 0% 0% round ${radii})`;
						})(),
						transition: `clip-path 900ms var(--ease-out-soft) ${wipeDelay}`,
						willChange: "clip-path"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-full w-full overflow-hidden motion-reduce:transition-none ${shapeClass}`,
							style: {
								transform: revealed ? "scale(1)" : "scale(1.15)",
								transition: `transform 900ms var(--ease-out-soft) ${wipeDelay}`,
								willChange: "transform"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: mediaSrc,
								alt: artisan.image ? `${artisan.name}, ${artisan.role}` : "",
								loading: "eager",
								decoding: "async",
								className: `h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] motion-reduce:transform-none motion-reduce:transition-none ${shapeClass} ${isOpen ? "scale-[1.06]" : "[@media(hover:hover)]:group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"}`
							})
						}),
						!artisan.image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": "true",
							className: `pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-background/45 px-3 pt-6 pb-8 transition-opacity duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${isOpen ? "opacity-0" : "opacity-100 [@media(hover:hover)]:group-hover:opacity-0 group-focus-visible:opacity-0"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Silhouette, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-3 rounded-full border border-foreground/20 bg-background/75 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-foreground/85",
								children: "Placeholder"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `absolute inset-0 flex flex-col items-center justify-center bg-background/88 px-4 text-center transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none sm:px-6 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-[20ch] text-xs leading-relaxed text-foreground/90 sm:text-sm",
								children: artisan.note
							})
						})
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-7 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl font-light leading-tight text-foreground",
				children: artisan.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-olive-deep",
				children: artisan.role
			})]
		})]
	});
}
function AboutArtisans() {
	const scrollRef = useScrollProgress();
	const [revealed, setRevealed] = (0, import_react.useState)(false);
	const [openIndex, setOpenIndex] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const el = scrollRef.current;
		if (!el) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
			setRevealed(true);
			return;
		}
		const io = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				setRevealed(true);
				io.unobserve(entry.target);
			}
		}, {
			threshold: 0,
			rootMargin: "0px 0px -12% 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, [scrollRef]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "artisans",
		className: "relative overflow-hidden bg-background py-16 text-foreground md:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mx-auto max-w-[88rem] px-6 md:px-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center text-olive-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							index: "",
							children: "The people"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-6 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-light leading-tight text-foreground",
						children: ["Meet the ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-olive-deep",
							children: "artisans"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-muted-foreground",
						children: "The hands behind every wall we finish."
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollRef,
				className: "relative mt-12 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute -left-3 -top-3 z-0 sm:-left-2 sm:-top-2",
						style: {
							transform: "translate3d(0, calc(var(--p, 0) * -14px), 0)",
							willChange: "transform"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "left-0 top-0 h-[56px] w-[56px] sm:h-[90px] sm:w-[90px]" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute -bottom-1 -right-3 z-0 sm:-bottom-2 sm:-right-2",
						style: {
							transform: "translate3d(0, calc(var(--p, 0) * 14px), 0)",
							willChange: "transform"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, { className: "bottom-0 right-0 h-[56px] w-[56px] rotate-180 sm:h-[90px] sm:w-[90px]" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10 grid grid-cols-2 gap-5 lg:grid-cols-4",
						children: artisans.map((artisan, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArtisanCard, {
							artisan,
							index: i,
							revealed,
							isOpen: openIndex === i,
							onToggle: () => setOpenIndex((prev) => prev === i ? null : i)
						}, `${artisan.role}-${i}`))
					})
				]
			})]
		})
	});
}
var css$1 = `
.tc-track { display: flex; width: max-content; animation: tc-slide var(--tc-time) linear infinite; }
.tc-wrap:hover .tc-track, .tc-wrap:focus-within .tc-track, .tc-wrap:active .tc-track, .tc-wrap.tc-paused .tc-track { animation-play-state: paused; }
@keyframes tc-slide { to { transform: translateX(-50%); } }
.tc-card { --w: 320px; --o: 80px; width: var(--w); height: 200px; margin-left: calc(var(--o) * -1); flex: none; position: relative; overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--o));
  mask-image: linear-gradient(to right, transparent, #000 var(--o)); }
.tc-card:focus-visible { box-shadow: inset 0 0 0 3px #b3ad6b; }
@media (max-width: 640px) { .tc-card { --w: 240px; --o: 56px; height: 160px; } }
@media (prefers-reduced-motion: reduce) {
  .tc-wrap { overflow-x: auto; }
  .tc-track { animation: none; }
  .tc-copy { display: none; }
}
`;
function TrustedCarousel() {
	const [open, setOpen] = (0, import_react.useState)(null);
	const items = projects.filter((p) => p.images.length > 0);
	if (!items.length) return null;
	const half = Array.from({ length: Math.ceil(12 / items.length) }, () => items).flat();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Trusted by",
		className: "bg-background pt-6 md:pt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: css$1 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[0.7rem] uppercase tracking-[0.32em] text-olive-deep",
					children: "Trusted by"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-3 font-display text-[clamp(2rem,3vw,2.5rem)] font-light",
					children: ["Spaces we have ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
						className: "text-olive-deep",
						children: "finished"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `tc-wrap overflow-hidden ${open ? "tc-paused" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tc-track",
					style: { "--tc-time": `${half.length * 5}s` },
					children: [...half, ...half].map((p, i) => {
						const copy = i >= items.length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							role: "button",
							tabIndex: copy ? -1 : 0,
							"aria-hidden": copy || void 0,
							"aria-label": copy ? void 0 : `View ${p.title} gallery`,
							onClick: () => setOpen(p),
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									setOpen(p);
								}
							},
							className: `tc-card group cursor-pointer outline-none ${copy ? "tc-copy" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.images[0],
								alt: copy ? "" : p.title,
								decoding: "async",
								className: "h-full w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/70 px-20 text-center text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 max-sm:px-14",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-2xl leading-tight",
									children: p.title
								}), p.info && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[0.65rem] uppercase tracking-[0.2em]",
									children: p.info
								})]
							})]
						}, i);
					})
				})
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
				item: {
					title: open.title,
					info: open.info,
					images: open.images
				},
				onClose: () => setOpen(null),
				label: "gallery",
				cta: "Like this work?"
			})
		]
	});
}
var steps = [
	{
		title: "Consult",
		text: "We see the space and discuss the look."
	},
	{
		title: "Sample",
		text: "You approve a finish and colour."
	},
	{
		title: "Prepare",
		text: "The wall is checked and primed."
	},
	{
		title: "Apply",
		text: "Artisans build the finish in layers."
	},
	{
		title: "Aftercare",
		text: "We guide you on upkeep."
	}
];
var css = `
/* The single flowing dotted connector */
.hww-connector {
  fill: none;
  stroke: #807933;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 0 11;
  animation: hww-flow 0.8s linear infinite;
}
@keyframes hww-flow {
  to { stroke-dashoffset: -11; }
}
@media (prefers-reduced-motion: reduce) {
  .hww-connector { animation: none; }
}
/* Bubble hover scale (layout-stable: transform only) */
.hww-bubble {
  transition: transform 300ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
.group:hover .hww-bubble,
.group:focus-within .hww-bubble {
  transform: scale(1.2);
}
/* Entrance: bubble pop-in and text fade-up with blur (unchanged behaviour) */
.hww-node {
  animation: hww-pop 600ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}
@keyframes hww-pop {
  0% { opacity: 0; transform: scale(0.4); }
  60% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 1; transform: scale(1); }
}
.hww-text {
  animation: hww-text 700ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}
@keyframes hww-text {
  0% { opacity: 0; transform: translateY(10px); filter: blur(6px); }
  100% { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@media (prefers-reduced-motion: reduce) {
  .hww-connector { animation: none; }
  .hww-node, .hww-text { animation: none; }
  .hww-bubble { transition: none; }
  .group:hover .hww-bubble,
  .group:focus-within .hww-bubble { transform: none; }
}
`;
function HowWeWork() {
	const gridRef = (0, import_react.useRef)(null);
	const bubbleRefs = (0, import_react.useRef)([]);
	const [isDesktop, setIsDesktop] = (0, import_react.useState)(false);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const [nodes, setNodes] = (0, import_react.useState)([]);
	const [size, setSize] = (0, import_react.useState)({
		w: 0,
		h: 0
	});
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onMq = () => setReduced(mq.matches);
		onMq();
		mq.addEventListener("change", onMq);
		return () => mq.removeEventListener("change", onMq);
	}, []);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(min-width: 1024px)");
		const onMq = () => setIsDesktop(mq.matches);
		onMq();
		mq.addEventListener("change", onMq);
		return () => mq.removeEventListener("change", onMq);
	}, []);
	(0, import_react.useEffect)(() => {
		const grid = gridRef.current;
		if (!grid) return;
		const measure = () => {
			const gr = grid.getBoundingClientRect();
			setSize({
				w: Math.round(gr.width),
				h: Math.round(gr.height)
			});
			const pts = bubbleRefs.current.filter(Boolean).map((n) => {
				const r = n.getBoundingClientRect();
				return {
					x: r.left - gr.left + r.width / 2,
					y: r.top - gr.top + r.height / 2
				};
			});
			setNodes(pts);
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(grid);
		window.addEventListener("resize", measure);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [isDesktop]);
	const pathD = (() => {
		if (nodes.length < 2) return "";
		const pts = nodes;
		let p = `M ${pts[0].x} ${pts[0].y}`;
		for (let i = 0; i < pts.length - 1; i++) {
			const p0 = pts[i];
			const p1 = pts[i + 1];
			const p2 = pts[i + 2] ?? p1;
			pts[i + 3];
			const c1x = p0.x + (p1.x - p0.x) / 6;
			const c1y = p0.y + (p1.y - p0.y) / 6;
			const c2x = p1.x - (p2.x - p1.x) / 6;
			const c2y = p1.y - (p2.y - p1.y) / 6;
			p += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p1.x} ${p1.y}`;
		}
		return p;
	})();
	const showLine = isDesktop && nodes.length === steps.length && pathD !== "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-cover bg-center pt-16 pb-40 md:pt-20 md:pb-44 bg-[#07204f]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "absolute inset-0 bg-cover bg-center",
				style: { backgroundImage: `url(${about_us_2_default})` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "absolute inset-0 bg-[#07204f]/60 [mask-image:linear-gradient(to_bottom,#000_0%,#000_75%,transparent_100%)]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: css }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-sand to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-background to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-[88rem] px-6 md:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-soft",
						children: "How we work"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-6 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-tight text-cream",
						children: ["From first visit to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "italic text-olive-soft",
							children: "final coat"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: gridRef,
					className: "relative mt-20 lg:mt-24",
					children: [
						showLine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							"aria-hidden": "true",
							viewBox: `0 0 ${size.w} ${size.h}`,
							preserveAspectRatio: "none",
							className: "pointer-events-none absolute inset-0 z-0 h-full w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "hww-connector",
								d: pathD,
								vectorEffect: "non-scaling-stroke"
							})
						}) : null,
						!isDesktop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute left-4 top-16 bottom-16 w-px overflow-hidden lg:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-px bg-olive-soft/50" })
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "relative z-10 grid grid-cols-1 gap-10 pl-8 sm:grid-cols-2 sm:pl-10 lg:grid-cols-5 lg:pl-0",
							children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "relative flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group relative flex w-full flex-col items-center rounded-t-full rounded-b-2xl px-5 pb-6 pt-16 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: (el) => {
											bubbleRefs.current[i] = el;
										},
										className: `hww-bubble hww-node absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-olive-soft bg-cream text-[0.7rem] font-medium leading-none text-olive-deep ${reduced ? "" : ""}`,
										style: { animationDelay: `${i * 160}ms` },
										children: String(i + 1).padStart(2, "0")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: reduced ? "" : "hww-text",
										style: { animationDelay: `${160 + i * 160}ms` },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-2xl leading-tight text-cream",
											children: step.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm leading-relaxed text-cream/80",
											children: step.text
										})]
									})]
								})
							}, step.title))
						})
					]
				})]
			})
		]
	});
}
function AboutRoute() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBanner, {
			heading: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["About ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
				className: "text-olive-soft",
				children: "Us"
			})] }),
			paragraph: "Mumbai-based lime plaster artisans, finishing walls by hand across India.",
			image: about_us_1_default,
			imagePosition: "right center"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutStory, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutPrinciples, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowWeWork, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutArtisans, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustedCarousel, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
//#endregion
export { AboutRoute as component };
