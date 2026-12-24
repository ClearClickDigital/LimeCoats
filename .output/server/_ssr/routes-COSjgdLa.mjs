import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, t as require_react } from "../_libs/react.mjs";
import { t as CornerButton } from "./CornerButton-BLJOpAsY.mjs";
import { a as SiteFooter, d as finishes, f as projects, h as testimonials, i as SectionLabel, l as contact, m as silver_silk_default, n as Lightbox, o as SiteHeader, p as reels, r as Reveal, s as benefits, t as BrandMark, u as distinctions } from "./SiteHeader-CT2FrXAd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-COSjgdLa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var about_us_1_default = "/assets/about_us_1-xFFBcvmz.png";
var about_us_2_default = "/assets/about_us_2-Bh1ca_6A.png";
var css = `
.di-flow { stroke-dasharray: 3 4; animation: di-flow 1.4s linear infinite; }
.di-trowel { animation: di-trowel 3s ease-in-out infinite; }
.di-sway { transform-origin: 24px 40px; animation: di-sway 3.5s ease-in-out infinite; }
.di-twinkle { animation: di-twinkle 2.2s ease-in-out infinite; }
@keyframes di-flow { to { stroke-dashoffset: -14; } }
@keyframes di-trowel { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(5px); } }
@keyframes di-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes di-twinkle { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .di-flow, .di-trowel, .di-sway, .di-twinkle { animation: none; }
}
`;
var icons = [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "di-trowel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 26 34 20l3 8-24 4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M23 23l-2-8 9-3" })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		className: "di-flow stroke-olive",
		d: "M6 40q6-5 12 0t12 0 12 0"
	})] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			className: "di-flow stroke-olive",
			cx: "24",
			cy: "24",
			r: "15"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "24",
			cy: "9",
			r: "3.5",
			className: "fill-background"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "37",
			cy: "31.5",
			r: "3.5",
			className: "fill-background"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "11",
			cy: "31.5",
			r: "3.5",
			className: "fill-background"
		})
	] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "di-sway",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24 40V20" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "stroke-olive",
				d: "M24 28C15 29 10 23 10 16c8-1 14 4 14 12z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "stroke-olive",
				d: "M24 22c0-9 6-14 14-13 0 8-5 14-14 13z"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 40h28" })] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 18h20l6 8-16 15L8 26z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "stroke-olive",
			d: "M8 26h32M14 18l5 8 5 15 5-15 5-8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "di-twinkle stroke-olive",
			d: "M38 5v10M33 10h10"
		})
	] })
];
function DistinctionIcon({ index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 48 48",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.3",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: "h-11 w-11 shrink-0 text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: css }), icons[index % icons.length]]
	});
}
/**
* Sets --p on the element as it crosses the screen:
* 1 = just entering from below, 0 = centred, -1 = leaving at the top.
*/
function useScrollProgress() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let frame = 0;
		const update = () => {
			frame = 0;
			const rect = el.getBoundingClientRect();
			const range = (window.innerHeight + rect.height) / 2;
			const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
			const p = Math.max(-1, Math.min(1, offset / range));
			el.style.setProperty("--p", p.toFixed(4));
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			cancelAnimationFrame(frame);
		};
	}, []);
	return ref;
}
var move = (transform) => ({
	transform,
	willChange: "transform"
});
function About() {
	const collage = useScrollProgress();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "about",
		className: "relative plaster-grain overflow-hidden bg-background py-24 md:py-36",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-t from-background to-transparent"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mx-auto grid max-w-[90rem] items-center gap-20 px-6 md:px-12 lg:grid-cols-2 lg:gap-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: collage,
				className: "relative mx-auto w-full max-w-md pb-20 lg:max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative aspect-[3/4] w-[76%] overflow-hidden rounded-t-full",
					style: move("translateY(calc(var(--p, 0) * -35px))"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: about_us_1_default,
						alt: "A lime plaster wall with softly lit arched niches",
						loading: "lazy",
						decoding: "async",
						className: "h-full w-full object-cover",
						style: move("scale(1.12) translateY(calc(var(--p, 0) * 4%))")
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-0 right-0 aspect-[3/4] w-[48%] overflow-hidden rounded-full border-[6px] border-background",
					style: move("translate(calc(var(--p, 0) * 30px), calc(var(--p, 0) * 110px))"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: about_us_2_default,
						alt: "",
						loading: "lazy",
						decoding: "async",
						className: "h-full w-full origin-[20%_55%] scale-[2.1] object-cover"
					})
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-olive-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							index: "",
							children: "About our company"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[1.08]",
						children: ["The Lime ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-olive-soft",
							children: "Artisans"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 space-y-4 text-base leading-[1.2] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Limecoats is a Mumbai-based company offering premium lime plaster and natural surface solutions across India. Our mineral-based finishes are breathable, toxin-free, zero VOC and environmentally responsible." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From Venetian plaster and terrazzo to textured and bespoke artisanal surfaces, every wall is designed to age beautifully." })]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "mt-9",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-5",
						children: distinctions.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DistinctionIcon, { index: i }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl leading-tight",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-[1.2] text-muted-foreground",
								children: item.text
							})] })]
						}, item.title))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
						size: "compact",
						href: "#contact",
						className: "mt-10 ml-3",
						children: "Book a visit"
					})]
				})]
			})]
		})]
	});
}
var extraBenefits = [
	{
		key: "toxinFree",
		title: "Toxin-free",
		text: "No added solvents or synthetic binders in pure lime plaster."
	},
	{
		key: "mineral",
		title: "Mineral-based",
		text: "Made from limestone, burnt and slaked, then blended with sand."
	},
	{
		key: "antibacterial",
		title: "Antibacterial",
		text: "Fresh lime is highly alkaline, which discourages bacteria and mould."
	},
	{
		key: "organic",
		title: "Organic",
		text: "A natural finish that can be tempered with plant fibres."
	}
];
var allBenefits = [...benefits, ...extraBenefits];
var motionCss = `
  .bx { transform-box: fill-box; transform-origin: center; }
  .bx-draw { stroke-dasharray: 1; animation: bx-draw 4s ease-in-out infinite; }
  .bx-twinkle { animation: bx-twinkle 2.4s ease-in-out infinite; }
  .bx-settle { animation: bx-settle 3.6s ease-in-out infinite; }
  .bx-repel { animation: bx-repel 3.2s ease-in-out infinite; }
  .bx-pulse { animation: bx-twinkle 3.2s ease-in-out infinite; }
  .bx-grow { transform-origin: 50% 100%; animation: bx-grow 4.5s ease-in-out infinite; }
  @keyframes bx-draw { 0% { stroke-dashoffset: 1; } 40%, 100% { stroke-dashoffset: 0; } }
  @keyframes bx-twinkle { 0%, 100% { opacity: .3; transform: scale(.75); } 50% { opacity: 1; transform: scale(1); } }
  @keyframes bx-settle { 0% { opacity: 0; transform: translateY(-14px); } 35%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; } }
  @keyframes bx-repel { 0%, 100% { transform: none; } 50% { transform: translate(var(--dx), var(--dy)); } }
  @keyframes bx-grow { 0% { transform: scale(.2); opacity: 0; } 40%, 85% { transform: scale(1); opacity: 1; } 100% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .bx-draw, .bx-twinkle, .bx-settle, .bx-repel, .bx-pulse, .bx-grow { animation: none; }
  }
`;
var delay = (s) => ({ animationDelay: `${s}s` });
function Diagram({ kind }) {
	const common = {
		viewBox: "0 0 160 120",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: "h-20 w-auto",
		"aria-hidden": true
	};
	if (kind === "toxinFree") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "text-olive-deep",
				stroke: "currentColor",
				d: "M80 14 C 80 14, 48 52, 48 74 A32 32 0 0 0 112 74 C 112 52, 80 14, 80 14 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx-draw",
				pathLength: 1,
				d: "M66 76 L76 86 L96 64"
			}),
			[
				[32, 36],
				[128, 46],
				[122, 100]
			].map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-twinkle",
				style: delay(i * .7),
				d: `M${x} ${y - 8} Q${x} ${y} ${x + 8} ${y} Q${x} ${y} ${x} ${y + 8} Q${x} ${y} ${x - 8} ${y} Q${x} ${y} ${x} ${y - 8}Z`
			}, x))
		]
	});
	if (kind === "mineral") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 104 H140" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-settle",
				d: "M34 104 L42 82 L68 78 L78 104 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-settle",
				style: delay(.3),
				d: "M82 104 L90 76 L116 82 L126 104 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-settle text-olive-deep",
				stroke: "currentColor",
				style: delay(.7),
				d: "M56 76 L68 48 L90 44 L104 74 L80 78 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-settle",
				style: delay(1.1),
				d: "M70 42 L80 20 L94 40 Z"
			})
		]
	});
	if (kind === "antibacterial") {
		const microbes = [
			{
				x: 36,
				y: 34,
				dx: -10,
				dy: -8
			},
			{
				x: 124,
				y: 36,
				dx: 10,
				dy: -8
			},
			{
				x: 34,
				y: 88,
				dx: -10,
				dy: 6
			},
			{
				x: 126,
				y: 86,
				dx: 10,
				dy: 6
			}
		];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			...common,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "80",
					cy: "60",
					r: "28",
					className: "text-olive-deep",
					stroke: "currentColor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "80",
					cy: "60",
					r: "36",
					opacity: "0.5",
					className: "bx bx-pulse"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "80",
					y: "64",
					textAnchor: "middle",
					fontSize: "11",
					stroke: "none",
					fill: "currentColor",
					letterSpacing: "2",
					children: "pH"
				}),
				microbes.map(({ x, y, dx, dy }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					className: "bx-repel",
					style: {
						"--dx": `${dx}px`,
						"--dy": `${dy}px`,
						...delay(i * .2)
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: x,
						cy: y,
						r: "6"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M${x} ${y - 10} V${y - 6} M${x} ${y + 6} V${y + 10} M${x - 10} ${y} H${x - 6} M${x + 6} ${y} H${x + 10}` })]
				}, i))
			]
		});
	}
	if (kind === "organic") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M28 100 H132" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M58 100 C 64 86, 96 86, 102 100",
				opacity: "0.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx-draw",
				pathLength: 1,
				d: "M80 90 C 78 72, 84 58, 80 40"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-grow text-olive-deep",
				stroke: "currentColor",
				style: {
					...delay(.8),
					transformOrigin: "100% 100%"
				},
				d: "M80 62 C 62 66, 48 54, 46 40 C 64 38, 78 46, 80 62 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "bx bx-grow text-olive-deep",
				stroke: "currentColor",
				style: {
					...delay(1.2),
					transformOrigin: "0% 100%"
				},
				d: "M81 46 C 82 28, 96 18, 114 20 C 112 38, 100 48, 81 46 Z"
			})
		]
	});
	if (kind === "breathable") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "62",
				y: "8",
				width: "36",
				height: "104",
				className: "text-olive-deep",
				stroke: "currentColor"
			}),
			[
				22,
				40,
				58,
				76,
				94
			].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: `M62 ${y + 10} L98 ${y - 8}`,
				className: "text-olive-deep",
				stroke: "currentColor",
				opacity: "0.45"
			}, y)),
			[
				34,
				60,
				86
			].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "vapour",
				d: `M8 ${y} C 30 ${y - 12}, 46 ${y + 12}, 68 ${y} S 110 ${y - 12}, 140 ${y}`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M134 ${y - 5} L141 ${y} L134 ${y + 5}` })] }, y))
		]
	});
	if (kind === "eco") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 96 H140" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "46",
				y: "62",
				width: "68",
				height: "34",
				className: "text-olive-deep",
				stroke: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M38 30 C 38 10, 122 10, 122 30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "vapour",
				d: "M122 30 V54"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M116 49 L122 56 L128 49" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "vapour",
				d: "M38 56 V30"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M32 36 L38 29 L44 36" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "80",
				y: "83",
				textAnchor: "middle",
				fontSize: "11",
				stroke: "none",
				fill: "currentColor",
				letterSpacing: "2",
				children: "CO₂"
			})
		]
	});
	if (kind === "lasting") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 14 H146" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 106 H146" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "text-olive-deep vapour",
				stroke: "currentColor",
				d: "M14 58 L30 46 L46 64 L62 44 L78 66 L94 46 L110 64 L126 48 L146 60"
			}),
			[
				30,
				62,
				94,
				126
			].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: `M${x} 22 V40`,
				opacity: "0.5"
			}, x)),
			[
				46,
				78,
				110
			].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: `M${x} 76 V98`,
				opacity: "0.5"
			}, x)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "16",
				y: "30",
				fontSize: "8",
				stroke: "none",
				fill: "currentColor",
				letterSpacing: "2",
				children: "LIME"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "16",
				y: "98",
				fontSize: "8",
				stroke: "none",
				fill: "currentColor",
				letterSpacing: "2",
				children: "WALL"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		...common,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "80",
				cy: "60",
				rx: "30",
				ry: "46",
				className: "text-olive-deep vapour",
				stroke: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "80",
				cy: "60",
				rx: "17",
				ry: "33",
				opacity: "0.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M20 60 H44 M116 60 H140",
				opacity: "0.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "80",
				y: "64",
				textAnchor: "middle",
				fontSize: "10",
				stroke: "none",
				fill: "currentColor",
				letterSpacing: "3",
				children: "VOC"
			})
		]
	});
}
function Benefits() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "benefits",
		className: "relative overflow-hidden bg-cover bg-center py-12 text-foreground md:py-16",
		style: { backgroundImage: `url(${silver_silk_default})` },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: motionCss }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 z-0 h-15 bg-gradient-to-b from-background to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-15 bg-gradient-to-t from-sand to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-[100rem] px-6 md:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-olive-deep",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						index: "",
						children: "Why lime plaster"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-[clamp(1.75rem,5vw,4rem)] font-light leading-[0.9] tracking-[-0.02em]",
						children: [
							"Breathe better,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "text-olive-deep md:pl-[1.4em]",
								children: "build smarter."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm italic text-foreground/85 leading-[1.2] md:max-w-[30ch] text-right md:text-left",
						children: "Lime plaster has been used for thousands of years, from ancient Roman aqueducts to Renaissance frescoes. Lime absorbs CO₂ as it cures and is naturally antibacterial, breathable, and free of VOCs — the healthiest choice for your home and the planet."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 py-6",
					children: allBenefits.map((benefit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-lg border border-foreground/15 bg-card/35 p-3 backdrop-blur-sm shadow-[0_8px_24px_rgb(0_0_0/0.08)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Diagram, { kind: benefit.key }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-bold italic text-lg leading-tight mb-1",
									style: { textShadow: "0 1px 4px rgb(0 0 0 / 0.18)" },
									children: benefit.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px] leading-[1.2] text-foreground/85",
									children: benefit.text
								})]
							})]
						})
					}, benefit.key))
				})]
			})
		]
	});
}
var files = /* #__PURE__ */ Object.assign({
	"/src/assets/textures/ColourWash/colourwash (2).jpg": "/assets/colourwash%20(2)-tG0AL3CT.jpg",
	"/src/assets/textures/ColourWash/colourwash(3).jpg": "/assets/colourwash(3)-_G6NFBdZ.jpg",
	"/src/assets/textures/ColourWash/colourwash.jpg": "/assets/colourwash-Cq0ExKOk.jpg",
	"/src/assets/textures/DecorativeSilk/decorative-silk(1).jpeg": "/assets/decorative-silk(1)-I8qN3h5Q.jpeg",
	"/src/assets/textures/DecorativeSilk/decorative-silk(2).jpeg": "/assets/decorative-silk(2)-Dlqap7eW.jpeg",
	"/src/assets/textures/DecorativeSilk/decorative-silk(3).jpeg": "/assets/decorative-silk(3)-CGp18KiB.jpeg",
	"/src/assets/textures/DecorativeSilk/decorative-silk(4).jpeg": "/assets/decorative-silk(4)-CDyvI9lh.jpeg",
	"/src/assets/textures/Drag/drag (1).jpg": "/assets/drag%20(1)-CNIeDzHy.jpg",
	"/src/assets/textures/Drag/drag (2).jpg": "/assets/drag%20(2)-6UwaVEp8.jpg",
	"/src/assets/textures/Drag/drag (3).jpg": "/assets/drag%20(3)-CqnnCLvM.jpg",
	"/src/assets/textures/Drag/drag (4).jpg": "/assets/drag%20(4)-BBGyhN2T.jpg",
	"/src/assets/textures/Drag/drag (5).jpg": "/assets/drag%20(5)-NXCXP8VF.jpg",
	"/src/assets/textures/Drag/drag (6).jpg": "/assets/drag%20(6)-BLPNDEdA.jpg",
	"/src/assets/textures/Drag/drag (7).jpg": "/assets/drag%20(7)-DC9_BvVz.jpg",
	"/src/assets/textures/Flooring/flooring (1).jpg": "/assets/flooring%20(1)-BwRzfZ2J.jpg",
	"/src/assets/textures/Flooring/flooring (10).jpg": "/assets/flooring%20(10)-Dn_3nFu5.jpg",
	"/src/assets/textures/Flooring/flooring (11).jpg": "/assets/flooring%20(11)-CTRf1V-2.jpg",
	"/src/assets/textures/Flooring/flooring (12).jpg": "/assets/flooring%20(12)-C589QTmV.jpg",
	"/src/assets/textures/Flooring/flooring (13).jpg": "/assets/flooring%20(13)-U8w9TRE3.jpg",
	"/src/assets/textures/Flooring/flooring (14).jpg": "/assets/flooring%20(14)-t8cd03JC.jpg",
	"/src/assets/textures/Flooring/flooring (15).jpg": "/assets/flooring%20(15)-ZaiwNcgd.jpg",
	"/src/assets/textures/Flooring/flooring (2).jpg": "/assets/flooring%20(2)-En2qnmXJ.jpg",
	"/src/assets/textures/Flooring/flooring (3).jpg": "/assets/flooring%20(3)-FFmt-HQe.jpg",
	"/src/assets/textures/Flooring/flooring (4).jpg": "/assets/flooring%20(4)-Dr5eTU6T.jpg",
	"/src/assets/textures/Flooring/flooring (5).jpg": "/assets/flooring%20(5)-CfC3r5em.jpg",
	"/src/assets/textures/Flooring/flooring (6).jpg": "/assets/flooring%20(6)-3e7DpHOh.jpg",
	"/src/assets/textures/Flooring/flooring (7).jpg": "/assets/flooring%20(7)-Ch725QnE.jpg",
	"/src/assets/textures/Flooring/flooring (8).jpg": "/assets/flooring%20(8)-Do36P5Tv.jpg",
	"/src/assets/textures/Flooring/flooring (9).jpg": "/assets/flooring%20(9)-C76uQxKq.jpg",
	"/src/assets/textures/Metallic/metallic (1).jpg": "/assets/metallic%20(1)-D3e2dA3a.jpg",
	"/src/assets/textures/Metallic/metallic (2).jpg": "/assets/metallic%20(2)-B3wOGhdC.jpg",
	"/src/assets/textures/Metallic/metallic (3).jpg": "/assets/metallic%20(3)-Bg_6OQXG.jpg",
	"/src/assets/textures/Metallic/metallic (4).jpg": "/assets/metallic%20(4)-C9UG2YqE.jpg",
	"/src/assets/textures/Metallic/metallic (5).jpg": "/assets/metallic%20(5)-BJP7f2yJ.jpg",
	"/src/assets/textures/PearlSilk/pearl_silk (1).jpg": "/assets/pearl_silk%20(1)-DEjXcsp2.jpg",
	"/src/assets/textures/PearlSilk/pearl_silk (2).jpg": "/assets/pearl_silk%20(2)-CIn214xi.jpg",
	"/src/assets/textures/PearlSilk/pearl_silk (3).jpg": "/assets/pearl_silk%20(3)-CosvEfuX.jpg",
	"/src/assets/textures/PearlSilk/pearl_silk (4).jpg": "/assets/pearl_silk%20(4)-Dx49pM2t.jpg",
	"/src/assets/textures/PearlSilk/pearl_silk (5).jpg": "/assets/pearl_silk%20(5)-B3tj5_r9.jpg",
	"/src/assets/textures/Pitted/pitted (1).jpg": "/assets/pitted%20(1)-CBbPzAz-.jpg",
	"/src/assets/textures/Pitted/pitted (2).jpg": "/assets/pitted%20(2)-DsxknSf4.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (1).jpg": "/assets/rough_concrete%20(1)-A1XfgFx6.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (10).jpg": "/assets/rough_concrete%20(10)-CNokrRYv.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (2).jpg": "/assets/rough_concrete%20(2)-DUoDDW-x.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (3).jpg": "/assets/rough_concrete%20(3)-DMZSmuSK.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (4).jpg": "/assets/rough_concrete%20(4)-LtP_s9EC.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (5).jpg": "/assets/rough_concrete%20(5)-Dxa3MpMR.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (6).jpg": "/assets/rough_concrete%20(6)-BUdrvrzJ.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (7).jpg": "/assets/rough_concrete%20(7)-BJV6bBGE.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (8).jpg": "/assets/rough_concrete%20(8)-foqQzLO9.jpg",
	"/src/assets/textures/RoughConcrete/rough_concrete (9).jpg": "/assets/rough_concrete%20(9)-D8vMxDlM.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (2).jpg": "/assets/rough_stone_finish%20(2)-DXi1kAMY.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (4).jpg": "/assets/rough_stone_finish%20(4)-CdScCxAC.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (5).jpg": "/assets/rough_stone_finish%20(5)-BtbNRCOZ.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (6).jpg": "/assets/rough_stone_finish%20(6)-SrU8sVFL.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (7).jpg": "/assets/rough_stone_finish%20(7)-NxgJG3J8.jpg",
	"/src/assets/textures/RoughStoneFinish/rough_stone_finish (8).jpg": "/assets/rough_stone_finish%20(8)-CR7inKwn.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (1).jpg": "/assets/smooth_concrete%20(1)-B4C6YJrA.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (2).jpg": "/assets/smooth_concrete%20(2)-Dwjw_8R3.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (3).jpg": "/assets/smooth_concrete%20(3)-D7PcAPa-.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (4).jpg": "/assets/smooth_concrete%20(4)-BgrqRy1C.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (5).jpg": "/assets/smooth_concrete%20(5)-CPzf5zv9.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (6).jpg": "/assets/smooth_concrete%20(6)-B8rzyJDd.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (7).jpg": "/assets/flooring%20(14)-t8cd03JC.jpg",
	"/src/assets/textures/SmoothConcrete/smooth_concrete (8).jpg": "/assets/smooth_concrete%20(8)-BYcpuDTZ.jpg"
});
var slug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
var imagesFor = (name) => Object.keys(files).filter((path) => slug(path.split("/").at(-2)) === slug(name)).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })).map((path) => files[path]);
var PER_PAGE = 5;
var CARD = 35;
var STEP = 16.25;
var DROP = 9;
function Finishes() {
	const [open, setOpen] = (0, import_react.useState)(null);
	const [page, setPage] = (0, import_react.useState)(0);
	const [active, setActive] = (0, import_react.useState)(4);
	const items = finishes.map((f) => ({
		name: f.name,
		description: f.note,
		images: imagesFor(f.name)
	})).filter((f) => f.images.length > 0);
	const pages = Math.ceil(items.length / PER_PAGE);
	const group = items.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
	const raised = Math.min(active, group.length - 1);
	const offset = (65 - STEP * (group.length - 1)) / 2;
	const turn = (d) => {
		setPage((p) => (p + d + pages) % pages);
		setActive(0);
	};
	const arrow = "h-11 w-11 rounded-md bg-olive text-2xl text-cream hover:opacity-80";
	const details = (item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "self-start text-xs",
			children: [
				item.images.length,
				" ",
				item.images.length === 1 ? "variant" : "variants"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-auto font-display text-xl leading-tight lg:text-2xl",
			children: item.name
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-1 text-xs leading-snug text-white/85 lg:text-sm",
			children: item.description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
			as: "span",
			size: "compact",
			light: true,
			className: "self-start",
			onClick: () => setOpen(item),
			children: "View variants"
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "finishes",
		className: "relative bg-sand pt-12 md:pt-16 pb-16 md:pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[100rem] px-6 md:px-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-none",
						children: ["Our ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-olive-deep",
							children: "finishes."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm leading-relaxed text-muted-foreground",
						children: [
							"Every finish is made with natural lime and mineral pigments, and applied by hand to suit your space.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
							" Colours can be customised to the requirement. Choose a finish to see its variants."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative mx-auto mt-12 hidden aspect-[848/376] max-w-[68rem] md:block",
					children: group.map((item, i) => {
						const distance = Math.abs(i - raised);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onPointerEnter: (e) => e.pointerType === "mouse" && setActive(i),
							onFocus: (e) => e.currentTarget.matches(":focus-visible") && setActive(i),
							onClick: () => i === raised ? setOpen(item) : setActive(i),
							"aria-label": `View ${item.name} variants`,
							className: "group absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-xl text-left shadow-[0_0_18px_rgb(0_0_0/0.28)] transition-[height] duration-[400ms] ease-out motion-reduce:transition-none",
							style: {
								left: `${offset + i * STEP}%`,
								width: `${CARD}%`,
								height: `${100 - distance * DROP}%`,
								zIndex: 10 - distance
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.images[0],
								alt: "",
								className: "absolute inset-0 h-full w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `absolute inset-0 flex flex-col bg-[linear-gradient(to_bottom,rgb(0_0_0/0.35)_0%,transparent_18%,transparent_52%,rgb(0_0_0/0.55)_72%,rgb(0_0_0/0.8)_100%)] p-4 text-white opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-5 ${i === raised ? "[@media(hover:none)]:opacity-100" : ""}`,
								children: details(item)
							})]
						}, item.name);
					})
				}),
				pages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 hidden items-center justify-center gap-5 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => turn(-1),
							"aria-label": "Previous finishes",
							className: arrow,
							children: "‹"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"aria-live": "polite",
							className: "text-xs uppercase tracking-[0.24em] text-muted-foreground",
							children: [
								page + 1,
								" / ",
								pages
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => turn(1),
							"aria-label": "Next finishes",
							className: arrow,
							children: "›"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 md:hidden",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "w-[78%] shrink-0 snap-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setOpen(item),
							className: "relative block aspect-[4/5] w-full overflow-hidden rounded-xl text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.images[0],
								alt: "",
								loading: "lazy",
								className: "absolute inset-0 h-full w-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-0 flex flex-col bg-[linear-gradient(to_bottom,rgb(0_0_0/0.35)_0%,transparent_18%,transparent_52%,rgb(0_0_0/0.55)_72%,rgb(0_0_0/0.8)_100%)] p-4 text-white",
								children: details(item)
							})]
						})
					}, item.name))
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
			item: {
				title: open.name,
				info: open.description,
				images: open.images
			},
			onClose: () => setOpen(null)
		})]
	});
}
var hero_image_default = "/assets/hero%20image-BIBNJG1X.webp";
var facts = [
	"Zero VOC",
	"Toxin-free",
	"Applied by hand"
];
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_image_default,
				alt: "Sunlight raking across a hand-finished lime plaster wall with an arched niche",
				fetchPriority: "high",
				decoding: "async",
				className: "hero-settle absolute inset-0 -z-20 h-full w-full object-cover object-[62%_50%]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-linear-to-b from-ink/45 via-ink/15 to-ink/60" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-radial from-ink/30 to-transparent to-55%" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto my-auto flex w-full max-w-3xl flex-col items-center px-6 pt-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "hero-rise w-14 text-olive-soft md:w-[4.5rem]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "hero-rise mt-6 flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-cream/90",
						style: { animationDelay: "150ms" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-olive-soft" }),
							"Limecoats · Luxury Lime Finishes",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-olive-soft" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "hero-rise mt-7 max-w-[16ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-light leading-[1.02] tracking-[-0.01em]",
						style: { animationDelay: "300ms" },
						children: [
							"Walls that ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "font-light text-olive-soft",
								children: "breathe"
							}),
							", and age beautifully."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hero-rise mt-6 max-w-md text-sm leading-[1.2] text-cream/85 md:text-base",
						style: { animationDelay: "450ms" },
						children: "Premium lime plaster and natural surfaces, made in Mumbai and applied across India."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
						size: "compact",
						href: "#finishes",
						className: "hero-rise mt-9",
						style: { animationDelay: "600ms" },
						children: "See the finishes"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "hero-rise mx-auto flex w-full max-w-[100rem] flex-wrap justify-center gap-x-10 gap-y-2 border-t border-cream/20 px-6 py-6 text-[0.66rem] uppercase tracking-[0.26em] text-cream/80 md:px-12",
				style: { animationDelay: "750ms" },
				children: facts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1 w-1 rotate-45 bg-olive-soft" }), fact]
				}, fact))
			})
		]
	});
}
var project_lines_default = "/assets/project-lines-KbpXhKyN.png";
function Projects() {
	const [open, setOpen] = (0, import_react.useState)(null);
	const shown = projects.slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "projects",
		className: "relative isolate overflow-hidden plaster-grain bg-background py-12 md:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 -z-10",
				children: ["top-0", "bottom-0"].map((position) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `absolute left-1/2 ${position} aspect-[16/9] w-full min-w-[56rem] -translate-x-1/2 opacity-10 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full w-full bg-[#B8943F]",
						style: {
							maskImage: `url(${project_lines_default})`,
							WebkitMaskImage: `url(${project_lines_default})`,
							maskSize: "100% 100%",
							WebkitMaskSize: "100% 100%"
						}
					})
				}, position))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-sand to-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[100rem] px-6 md:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "grid gap-8 lg:grid-cols-12 lg:items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-olive-deep",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
									index: "",
									children: "Our projects"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-8 font-display text-[clamp(1.75rem,5vw,4rem)] font-light leading-none tracking-[-0.015em]",
								children: [
									"Homes, studios and restaurants",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-olive-deep",
										children: "across Mumbai and beyond."
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-[1.2] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:mt-14",
							children: "A selection of the clients and sites Limecoats has worked on, from Juhu bungalows to villas in Karjat and Khandala."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
						children: shown.map((project, i) => {
							const hasImages = project.images.length > 0;
							const card = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								hasImages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: project.images[0],
									alt: project.title,
									loading: "lazy",
									className: "h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06]"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-placeholder": "project-photo",
									className: "awaiting flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[0.62rem] font-medium uppercase tracking-[0.3em] text-olive-deep",
											children: "Placeholder"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-display text-2xl italic",
											children: ["Project photo ", i + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: "To be supplied"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/55 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-60" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 flex translate-y-3 flex-col items-center justify-center gap-2 p-4 text-center opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:justify-end [@media(hover:none)]:opacity-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-xl text-white md:text-2xl",
										children: project.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[0.65rem] uppercase tracking-[0.24em] text-white/80",
										children: project.info
									})]
								})
							] });
							if (hasImages) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOpen(project),
								className: "group relative block aspect-square w-full overflow-hidden rounded-xl text-left",
								children: card
							}, i);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "group relative block aspect-square w-full overflow-hidden rounded-xl",
								children: card
							}, i);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerButton, {
							href: "/projects",
							children: "View more projects"
						})
					})
				]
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 bottom-0 h-15 bg-gradient-to-t from-secondary to-transparent"
			})
		]
	});
}
function Tile({ index, className = "" }) {
	const reel = reels[index];
	if (!reel) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: reel.url,
		target: "_blank",
		rel: "noopener noreferrer",
		"aria-label": `Watch reel ${index + 1} on Instagram`,
		className: `group relative block aspect-[9/14] overflow-hidden rounded-xl lg:aspect-auto ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: reel.image,
			alt: "",
			loading: "lazy",
			decoding: "async",
			className: "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:brightness-75 group-focus-visible:brightness-75 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			viewBox: "0 0 12 14",
			"aria-hidden": "true",
			className: "absolute right-3 top-3 h-4 w-4 text-white drop-shadow",
			fill: "currentColor",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M0 0 L12 7 L0 14 Z" })
		})]
	});
}
function Reels() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "reels",
		className: "bg-background py-12 md:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-[100rem] px-6 md:px-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-1.5 lg:h-[calc(100svh-var(--header-h))] lg:min-h-[44rem] lg:grid-cols-5 lg:grid-rows-2 lg:gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "order-first col-span-2 grid min-h-0 grid-cols-2 gap-1.5 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							index: 8,
							className: "lg:min-h-0 lg:flex-1"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "order-first col-span-2 flex shrink-0 flex-col items-center gap-3 bg-primary px-6 py-8 text-center text-primary-foreground lg:order-none rounded-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[0.65rem] font-medium uppercase tracking-[0.3em] text-olive-soft",
									children: "Instagram reels"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-[clamp(1.8rem,2.4vw,2.6rem)] font-light leading-none",
									children: ["Walls in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "text-olive-soft",
										children: "the making."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-xs text-sm leading-[1.2] text-cream/75",
									children: "Trowel work, fresh finishes and site visits. Follow the process on Instagram."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: contact.instagramUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "font-display text-xl italic underline decoration-olive-soft underline-offset-8",
									children: contact.instagramHandle
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							index: 9,
							className: "lg:min-h-0 lg:flex-1"
						})
					]
				}), reels.slice(0, 8).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, { index: i }, i))]
			})
		}) })
	});
}
function Testimonials() {
	const [i, setI] = (0, import_react.useState)(0);
	const [active, setActive] = (0, import_react.useState)(null);
	const containerRef = (0, import_react.useRef)(null);
	const dialogRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const count = testimonials.length;
	const goTo = (0, import_react.useCallback)((n) => setI((p) => Math.min(Math.max(p + n, 0), count - 1)), [count]);
	const next = (0, import_react.useCallback)(() => goTo(1), [goTo]);
	const prev = (0, import_react.useCallback)(() => goTo(-1), [goTo]);
	(0, import_react.useEffect)(() => {
		containerRef.current?.querySelectorAll("video").forEach((v) => v.pause());
	}, [i]);
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (active !== null && !dialog.open) {
			dialog.showModal();
			videoRef.current?.play().catch(() => {});
		} else if (active === null && dialog.open) dialog.close();
	}, [active]);
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		const onClose = () => setActive(null);
		dialog.addEventListener("close", onClose);
		return () => dialog.removeEventListener("close", onClose);
	}, []);
	let touchStartX = 0;
	const onTouchStart = (e) => {
		touchStartX = e.touches[0].clientX;
	};
	const onTouchEnd = (e) => {
		const endX = e.changedTouches[0]?.clientX;
		if (endX === void 0) return;
		const diff = touchStartX - endX;
		if (Math.abs(diff) > 40) if (diff > 0) next();
		else prev();
	};
	const arrowClass = "h-11 w-11 rounded-md bg-olive text-2xl text-cream transition-opacity hover:opacity-80 disabled:opacity-35";
	const open = active !== null ? testimonials[active] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "testimonials",
		className: "relative bg-secondary py-16 md:py-20",
		onKeyDown: (e) => {
			if (e.key === "ArrowLeft") prev();
			if (e.key === "ArrowRight") next();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[100rem] px-6 md:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "flex flex-col items-center text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex w-full justify-center text-olive-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							index: "",
							children: "Testimonials"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-none",
						children: ["In their ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-olive-deep",
							children: "own words."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-8 grid max-w-6xl grid-cols-2 items-center gap-4 lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:gap-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: containerRef,
							className: "col-span-2 overflow-hidden lg:col-span-1 lg:col-start-2 lg:row-start-1",
							onTouchStart,
							onTouchEnd,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex transition-transform duration-500 ease-out",
								style: { transform: `translateX(${-i * 100}%)` },
								children: testimonials.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									inert: idx !== i,
									className: "grid w-full min-w-full shrink-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-xl bg-muted lg:col-start-2 lg:row-start-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActive(idx),
											"aria-label": `Play testimonial ${idx + 1}`,
											className: "group absolute inset-0 block h-full w-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												src: t.media.src,
												preload: "metadata",
												muted: true,
												playsInline: true,
												className: "h-full w-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-14 w-14 items-center justify-center rounded-full bg-olive text-2xl text-cream shadow-lg transition-transform duration-300 group-hover:scale-110",
													children: "▶"
												})
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "lg:col-start-1 lg:row-start-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-3xl text-foreground",
												children: t.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
												className: "mt-4 max-w-2xl text-base leading-[1.8] text-muted-foreground",
												children: t.quote
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-6 font-display text-xl text-olive-deep",
												children: t.name
											})
										]
									})]
								}, idx))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: prev,
							"aria-label": "Previous testimonial",
							disabled: i === 0,
							className: `justify-self-end lg:col-start-1 lg:row-start-1 ${arrowClass}`,
							children: "‹"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: next,
							"aria-label": "Next testimonial",
							disabled: i === count - 1,
							className: `justify-self-start lg:col-start-3 lg:row-start-1 ${arrowClass}`,
							children: "›"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
				ref: dialogRef,
				"aria-label": "Testimonial video",
				onClick: (e) => e.target === e.currentTarget && dialogRef.current?.close(),
				className: "m-auto h-[90dvh] max-h-none w-[90vw] max-w-[56rem] overflow-hidden rounded-2xl bg-neutral-900 p-0 text-white backdrop:bg-black/80",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex h-full w-full items-center justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close testimonial",
						onClick: () => dialogRef.current?.close(),
						className: "absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-2xl leading-none text-white hover:bg-black/90",
						children: "×"
					}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: videoRef,
						src: open.media.src,
						controls: true,
						autoPlay: true,
						playsInline: true,
						className: "h-full w-full object-contain"
					}, open.media.src)]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 bottom-0 h-15 bg-gradient-to-t from-background to-transparent"
			})
		]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benefits, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Finishes, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reels, {})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
//#endregion
export { Index as component };
