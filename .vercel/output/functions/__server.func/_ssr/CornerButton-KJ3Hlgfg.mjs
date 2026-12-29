import { n as require_jsx_runtime } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CornerButton-KJ3Hlgfg.js
var import_jsx_runtime = require_jsx_runtime();
/**
* The brushed-corner artwork used by CornerButton, extracted so the "Who we
* are" images can reuse the exact same graphics without duplicating or
* altering them. Behaviour and visuals are unchanged.
*/
function CornerArt({ className, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		"aria-hidden": "true",
		className: `pointer-events-none absolute transition-[width] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none ${compact ? "h-6 w-9 group-hover:w-[75%] group-focus-visible:w-[75%]" : "h-12 w-[4.5rem] group-hover:w-[65%] group-focus-visible:w-[65%]"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 70 8",
				preserveAspectRatio: "none",
				className: `absolute left-0 top-0 w-full overflow-visible fill-olive-soft ${compact ? "h-1" : "h-2"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M0 3.5C19 1 44 4 70 1.5L67 3.5C46 6.5 23 5 1 7.5Z" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 8 46",
				preserveAspectRatio: "none",
				className: `absolute left-0 top-0 h-full overflow-visible fill-olive-soft ${compact ? "w-1" : "w-2"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 46C2 34 3.5 17 2.5 2L7.5 1C6.5 15 8 30 5 46Z" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 100 100",
				preserveAspectRatio: "none",
				className: `absolute opacity-75 ${compact ? "left-[5px] top-[5px] h-[calc(100%-5px)] w-[calc(100%-10px)]" : "left-[9px] top-[9px] h-[calc(100%-9px)] w-[calc(100%-20px)]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M0 100V0H100",
					fill: "none",
					className: "stroke-olive-soft",
					strokeWidth: "1.3",
					strokeDasharray: "70 3 25 2",
					vectorEffect: "non-scaling-stroke"
				})
			})
		]
	});
}
var base = "group relative inline-flex items-center justify-center whitespace-nowrap px-9 py-5 text-[0.72rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";
var compactBase = "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 hover:text-olive-soft focus-visible:text-olive-soft motion-reduce:transition-none";
var compactLightBase = "group relative inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-[0.68rem] font-medium uppercase transition-colors duration-500 motion-reduce:transition-none";
function CornerButton(props) {
	const compact = props.size === "compact";
	const light = props.light === true;
	const inner = (children) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, {
			compact,
			className: `-scale-x-100 ${compact ? "-right-1 -top-1" : "-right-2 -top-2"}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "grid place-items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "invisible col-start-1 row-start-1 tracking-[0.36em]",
				children
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "col-start-1 row-start-1 tracking-[0.26em] transition-[letter-spacing] duration-500 ease-out group-hover:tracking-[0.36em] group-focus-visible:tracking-[0.36em] motion-reduce:transition-none",
				children
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerArt, {
			compact,
			className: `-scale-y-100 ${compact ? "-bottom-1 -left-1" : "-bottom-2 -left-2"}`
		})
	] });
	const cls = (extra = "") => {
		return `${compact ? light ? compactLightBase : compactBase : base} ${extra}`;
	};
	if (props.href !== void 0) {
		const { className, children, size: _size, light: _light, ...rest } = props;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			...rest,
			className: cls(className),
			children: inner(children)
		});
	}
	if (props.as === "span") {
		const { className, children, size: _size, light: _light, as: _as, ...rest } = props;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			...rest,
			className: cls(className),
			children: inner(children)
		});
	}
	const { className, children, size: _size, light: _light, type = "button", ...rest } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...rest,
		type,
		className: cls(className),
		children: inner(children)
	});
}
//#endregion
export { CornerButton as n, CornerArt as t };
