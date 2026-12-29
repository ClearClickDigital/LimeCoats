import { r as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about_us_1-Gib3k9iz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var about_us_2_default = "/assets/about_us_2-DnQaOPUw.png";
var drag__1__default = "/assets/drag%20(1)-CNIeDzHy.jpg";
/**
* Sets --p on the element as it crosses the screen:
* 1 = just entering from below, 0 = centred, -1 = leaving at the top.
* Returns a ref to attach to the element that should move.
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
var project_lines_default = "/assets/project-lines-KbpXhKyN.png";
var colourwash__2__default = "/assets/colourwash%20(2)-tG0AL3CT.jpg";
var drag__2__default = "/assets/drag%20(2)-6UwaVEp8.jpg";
var colourwash_default = "/assets/colourwash-Cq0ExKOk.jpg";
var about_us_1_default = "/assets/about_us_1-xFFBcvmz.png";
//#endregion
export { drag__1__default as a, useScrollProgress as c, colourwash_default as i, about_us_2_default as n, drag__2__default as o, colourwash__2__default as r, project_lines_default as s, about_us_1_default as t };
