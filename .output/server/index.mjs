globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-21T08:28:46.616Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"b666-yEaHNJivOsR43fLd0pslO00km3Y\"",
		"mtime": "2026-12-21T08:28:21.704Z",
		"size": 46694,
		"path": "../public/favicon.png"
	},
	"/assets/01 10 2-DCIbMLaw.jpg": {
		"type": "image/jpeg",
		"etag": "\"a2011-M/nCnGICduDj7FnDZgPqsqSfnVU\"",
		"mtime": "2026-12-24T10:14:46.836Z",
		"size": 663569,
		"path": "../public/assets/01 10 2-DCIbMLaw.jpg"
	},
	"/assets/01 39-VVtsJ_EU.jpg": {
		"type": "image/jpeg",
		"etag": "\"a5919-miEG/4rXU2e6NtuTT9wh7yJmidA\"",
		"mtime": "2026-12-24T10:14:46.836Z",
		"size": 678169,
		"path": "../public/assets/01 39-VVtsJ_EU.jpg"
	},
	"/assets/01 51-B7vgSATE.jpg": {
		"type": "image/jpeg",
		"etag": "\"a32b6-Kb9NPLC9HYawPxaLWrpqqz7Gh6k\"",
		"mtime": "2026-12-24T10:14:46.838Z",
		"size": 668342,
		"path": "../public/assets/01 51-B7vgSATE.jpg"
	},
	"/assets/02 3-DXqW_ps9.jpg": {
		"type": "image/jpeg",
		"etag": "\"a54c6-e6codAFQL5lPRYLkZpjt9x2Q100\"",
		"mtime": "2026-12-24T10:14:46.842Z",
		"size": 677062,
		"path": "../public/assets/02 3-DXqW_ps9.jpg"
	},
	"/assets/01 4-DSI4ypR_.jpg": {
		"type": "image/jpeg",
		"etag": "\"e22f6-PJoH26JaPzqhEoYf7gdeQ3kg5TI\"",
		"mtime": "2026-12-24T10:14:46.837Z",
		"size": 926454,
		"path": "../public/assets/01 4-DSI4ypR_.jpg"
	},
	"/assets/01 52-LCxxx7mi.jpg": {
		"type": "image/jpeg",
		"etag": "\"e243a-yMo845tE5KwFKF4v7n6AYx+dsPc\"",
		"mtime": "2026-12-24T10:14:46.839Z",
		"size": 926778,
		"path": "../public/assets/01 52-LCxxx7mi.jpg"
	},
	"/assets/01-01 2 (2)-BkSqDCx6.jpg": {
		"type": "image/jpeg",
		"etag": "\"b76b0-6rU32OH19YcV4a4205bLGURvr6I\"",
		"mtime": "2026-12-24T10:14:46.840Z",
		"size": 751280,
		"path": "../public/assets/01-01 2 (2)-BkSqDCx6.jpg"
	},
	"/assets/02 30-CaZj1fVY.jpg": {
		"type": "image/jpeg",
		"etag": "\"bde34-n0+VRjJ1LQVTZG4+u82SRIZGdAc\"",
		"mtime": "2026-12-24T10:14:46.844Z",
		"size": 777780,
		"path": "../public/assets/02 30-CaZj1fVY.jpg"
	},
	"/assets/03 11 1-CKQG9om0.jpg": {
		"type": "image/jpeg",
		"etag": "\"9ad1f-yKCuQPk/iW4uwm5QaWIr1VtD/gs\"",
		"mtime": "2026-12-24T10:14:46.847Z",
		"size": 634143,
		"path": "../public/assets/03 11 1-CKQG9om0.jpg"
	},
	"/assets/03 34-CA1hdo-i.jpg": {
		"type": "image/jpeg",
		"etag": "\"9f02f-uyHkjJD6Dxbq/KN3VDAIT2zy8wY\"",
		"mtime": "2026-12-24T10:14:46.848Z",
		"size": 651311,
		"path": "../public/assets/03 34-CA1hdo-i.jpg"
	},
	"/assets/02-01 4 (1) 1-C6q6jFLh.jpg": {
		"type": "image/jpeg",
		"etag": "\"e6bc1-9ttKSuLRM9VjaWwpaMpEy7SOIro\"",
		"mtime": "2026-12-24T10:14:46.845Z",
		"size": 945089,
		"path": "../public/assets/02-01 4 (1) 1-C6q6jFLh.jpg"
	},
	"/assets/02 40-BXZwNuu4.jpg": {
		"type": "image/jpeg",
		"etag": "\"deb05-nHHNuZDOl4rtA3Zhka31K+qYaWQ\"",
		"mtime": "2026-12-24T10:14:46.845Z",
		"size": 912133,
		"path": "../public/assets/02 40-BXZwNuu4.jpg"
	},
	"/assets/03 42-DuxAfHX4.jpg": {
		"type": "image/jpeg",
		"etag": "\"b7fa7-BS5efcaXOuojqUA2MpwXGbbkRxs\"",
		"mtime": "2026-12-24T10:14:46.850Z",
		"size": 753575,
		"path": "../public/assets/03 42-DuxAfHX4.jpg"
	},
	"/assets/03 4-C-7lH8DI.jpg": {
		"type": "image/jpeg",
		"etag": "\"bab96-oEiqSItwe6la/9f1e/tvUwTt4pI\"",
		"mtime": "2026-12-24T10:14:46.849Z",
		"size": 764822,
		"path": "../public/assets/03 4-C-7lH8DI.jpg"
	},
	"/assets/04 32-B-ojdsno.jpg": {
		"type": "image/jpeg",
		"etag": "\"8b53d-2sc1k0/uKWgEoz2ofjiIWV3CCVU\"",
		"mtime": "2026-12-24T10:14:46.854Z",
		"size": 570685,
		"path": "../public/assets/04 32-B-ojdsno.jpg"
	},
	"/assets/03-01 2 (1) 1-BajOWONU.jpg": {
		"type": "image/jpeg",
		"etag": "\"c6861-6RVNa/CI0sLgNPeVRs+7vrpAH1w\"",
		"mtime": "2026-12-24T10:14:46.852Z",
		"size": 813153,
		"path": "../public/assets/03-01 2 (1) 1-BajOWONU.jpg"
	},
	"/assets/03 43-KpX6PUd3.jpg": {
		"type": "image/jpeg",
		"etag": "\"a24d7-5NlD3s9fMW6qTfJhMk8/lZFgsdk\"",
		"mtime": "2026-12-24T10:14:46.851Z",
		"size": 664791,
		"path": "../public/assets/03 43-KpX6PUd3.jpg"
	},
	"/assets/04 25-BGnYEuAz.jpg": {
		"type": "image/jpeg",
		"etag": "\"a6682-Ma0WO4OkUC7O9xQQV0CdKE+d0Jg\"",
		"mtime": "2026-12-24T10:14:46.854Z",
		"size": 681602,
		"path": "../public/assets/04 25-BGnYEuAz.jpg"
	},
	"/assets/04 4-BPRJ2_hK.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1e03-3RACgyNTf4yjAvkULLfg2aHThac\"",
		"mtime": "2026-12-24T10:14:46.856Z",
		"size": 859651,
		"path": "../public/assets/04 4-BPRJ2_hK.jpg"
	},
	"/assets/04-01 6-CUVtw8Bu.jpg": {
		"type": "image/jpeg",
		"etag": "\"c5f96-79sfW8AYcy3cfbz4ekZJTbbJ3ig\"",
		"mtime": "2026-12-24T10:14:46.857Z",
		"size": 810902,
		"path": "../public/assets/04-01 6-CUVtw8Bu.jpg"
	},
	"/assets/04 33-Cjt6VDZc.jpg": {
		"type": "image/jpeg",
		"etag": "\"c7db9-lznjPB4j2qrlK5HvE4QjM1kCZBk\"",
		"mtime": "2026-12-24T10:14:46.855Z",
		"size": 818617,
		"path": "../public/assets/04 33-Cjt6VDZc.jpg"
	},
	"/assets/05 5-CPKJjQU-.jpg": {
		"type": "image/jpeg",
		"etag": "\"46ae5-DPigt/BarVT3Smeu8wWk8a0CmSM\"",
		"mtime": "2026-12-24T10:14:46.864Z",
		"size": 289509,
		"path": "../public/assets/05 5-CPKJjQU-.jpg"
	},
	"/assets/4-COrcs2GS.jpg": {
		"type": "image/jpeg",
		"etag": "\"75134-l50h0YcUv/Az7VK3zUDwkTzLMGU\"",
		"mtime": "2026-12-24T10:14:46.896Z",
		"size": 479540,
		"path": "../public/assets/4-COrcs2GS.jpg"
	},
	"/assets/05 20-Dga9dns6.jpg": {
		"type": "image/jpeg",
		"etag": "\"8b28f-pvMa91eFvyl1uIEcFRMfmnSb7f4\"",
		"mtime": "2026-12-24T10:14:46.857Z",
		"size": 569999,
		"path": "../public/assets/05 20-Dga9dns6.jpg"
	},
	"/assets/02 1 2-7zOI_TAA.png": {
		"type": "image/png",
		"etag": "\"1c7136-lDNLFGQ9NSixbDg5dXu0TyshWVM\"",
		"mtime": "2026-12-24T10:14:46.841Z",
		"size": 1863990,
		"path": "../public/assets/02 1 2-7zOI_TAA.png"
	},
	"/assets/03 1 2-CKIDZU5g.png": {
		"type": "image/png",
		"etag": "\"1b6c38-Qz5caDQVVdGwrJq9b8ptBol2WLs\"",
		"mtime": "2026-12-24T10:14:46.846Z",
		"size": 1797176,
		"path": "../public/assets/03 1 2-CKIDZU5g.png"
	},
	"/assets/04 1 2-CHyu3IdZ.png": {
		"type": "image/png",
		"etag": "\"1c78d6-7GZOs4A/9RJenyrP9VLs3hLjwUo\"",
		"mtime": "2026-12-24T10:14:46.853Z",
		"size": 1865942,
		"path": "../public/assets/04 1 2-CHyu3IdZ.png"
	},
	"/assets/05 28-C46U3qfz.jpg": {
		"type": "image/jpeg",
		"etag": "\"aa031-wV8ZwrWksLvOCDzfz3pAW8RviSk\"",
		"mtime": "2026-12-24T10:14:46.861Z",
		"size": 696369,
		"path": "../public/assets/05 28-C46U3qfz.jpg"
	},
	"/assets/06 8-CQ10f-7l.jpg": {
		"type": "image/jpeg",
		"etag": "\"92758-fKUTIs3vmTE33kUbY0c5WQp2xw8\"",
		"mtime": "2026-12-24T10:14:46.867Z",
		"size": 599896,
		"path": "../public/assets/06 8-CQ10f-7l.jpg"
	},
	"/assets/05-01 2 (1)-C0Xf6R6s.jpg": {
		"type": "image/jpeg",
		"etag": "\"b52b4-Ok1FwFTPysXQEXNSxbKWQEvzfLA\"",
		"mtime": "2026-12-24T10:14:46.866Z",
		"size": 742068,
		"path": "../public/assets/05-01 2 (1)-C0Xf6R6s.jpg"
	},
	"/assets/08 1-t_OILRNg.jpg": {
		"type": "image/jpeg",
		"etag": "\"cbb11-xKpAXo2b9JOLt4eFkfy6uQVkPHs\"",
		"mtime": "2026-12-24T10:14:46.870Z",
		"size": 834321,
		"path": "../public/assets/08 1-t_OILRNg.jpg"
	},
	"/assets/1-BqTC9yV2.jpg": {
		"type": "image/jpeg",
		"etag": "\"89f71-dzU9zRqu1LeUt7f4MeQEH76X/y8\"",
		"mtime": "2026-12-24T10:14:46.878Z",
		"size": 565105,
		"path": "../public/assets/1-BqTC9yV2.jpg"
	},
	"/assets/1-CVMJbIbS.jpg": {
		"type": "image/jpeg",
		"etag": "\"c8318-hLosU1FomVnQ4jwCcuftCaWZBVs\"",
		"mtime": "2026-12-24T10:14:46.879Z",
		"size": 819992,
		"path": "../public/assets/1-CVMJbIbS.jpg"
	},
	"/assets/2-D9sIjBqZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"c9311-JUv8pLk3YIyf3DeFkEc4v1lvu1E\"",
		"mtime": "2026-12-24T10:14:46.884Z",
		"size": 824081,
		"path": "../public/assets/2-D9sIjBqZ.jpg"
	},
	"/assets/3-CgqNX-oF.jpg": {
		"type": "image/jpeg",
		"etag": "\"ee3a6-m8SbEZpZRRkohrJ15aRJXIr1R14\"",
		"mtime": "2026-12-24T10:14:46.885Z",
		"size": 975782,
		"path": "../public/assets/3-CgqNX-oF.jpg"
	},
	"/assets/2-BWQBtRM1.jpg": {
		"type": "image/jpeg",
		"etag": "\"e9d10-kbjphZ9g+5vdfgcyHeWxRi9NX+o\"",
		"mtime": "2026-12-24T10:14:46.883Z",
		"size": 957712,
		"path": "../public/assets/2-BWQBtRM1.jpg"
	},
	"/assets/7-Cz_ZIL-u.jpg": {
		"type": "image/jpeg",
		"etag": "\"fbd53-3ZlKcGTJvATuT/YoCJkoTEVMJ3k\"",
		"mtime": "2026-12-24T10:14:46.912Z",
		"size": 1031507,
		"path": "../public/assets/7-Cz_ZIL-u.jpg"
	},
	"/assets/7-DrMwGUcS.jpg": {
		"type": "image/jpeg",
		"etag": "\"f642e-G03l3hN+hH5ii1NgBJa3zQs4QUo\"",
		"mtime": "2026-12-24T10:14:46.913Z",
		"size": 1008686,
		"path": "../public/assets/7-DrMwGUcS.jpg"
	},
	"/assets/8-Bk8RQDa3.jpg": {
		"type": "image/jpeg",
		"etag": "\"a4167-88vCLjRSVw9nwE3QAFabKSihEk4\"",
		"mtime": "2026-12-24T10:14:46.914Z",
		"size": 672103,
		"path": "../public/assets/8-Bk8RQDa3.jpg"
	},
	"/assets/07 2-CrrOyKeA.jpg": {
		"type": "image/jpeg",
		"etag": "\"114ef6-+WIEHdh+s03dimzTLMQ02uSaiIs\"",
		"mtime": "2026-12-24T10:14:46.869Z",
		"size": 1134326,
		"path": "../public/assets/07 2-CrrOyKeA.jpg"
	},
	"/assets/about-niche-wall-BX37PbwJ.jpg": {
		"type": "image/jpeg",
		"etag": "\"31072-hZVI/uEN54+8AVxtfPddlCiS4iw\"",
		"mtime": "2026-12-24T10:14:47.007Z",
		"size": 200818,
		"path": "../public/assets/about-niche-wall-BX37PbwJ.jpg"
	},
	"/assets/5-D69ZN4A-.jpg": {
		"type": "image/jpeg",
		"etag": "\"134221-dqfO0TFsbD73FBJxJecThi64tSw\"",
		"mtime": "2026-12-24T10:14:46.899Z",
		"size": 1262113,
		"path": "../public/assets/5-D69ZN4A-.jpg"
	},
	"/assets/colourwash (2)-tG0AL3CT.jpg": {
		"type": "image/jpeg",
		"etag": "\"2f9b2-56hK36i5HXMPEx1h7bTIIqiIeeI\"",
		"mtime": "2026-12-24T10:14:47.014Z",
		"size": 194994,
		"path": "../public/assets/colourwash (2)-tG0AL3CT.jpg"
	},
	"/assets/8-TUyd1FuX.jpg": {
		"type": "image/jpeg",
		"etag": "\"dc012-jz8Y0DSgzKDOWLTaF2Y/Z9b3gjA\"",
		"mtime": "2026-12-24T10:14:46.919Z",
		"size": 901138,
		"path": "../public/assets/8-TUyd1FuX.jpg"
	},
	"/assets/colourwash(3)-_G6NFBdZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"331f4-qoOoajvHMADe54MA+aUgwzdA4d4\"",
		"mtime": "2026-12-24T10:14:47.015Z",
		"size": 209396,
		"path": "../public/assets/colourwash(3)-_G6NFBdZ.jpg"
	},
	"/assets/6-CGyvgNDt.jpg": {
		"type": "image/jpeg",
		"etag": "\"10cc40-OpdVZ+tERIB6kq26dQt9CSh367o\"",
		"mtime": "2026-12-24T10:14:46.906Z",
		"size": 1100864,
		"path": "../public/assets/6-CGyvgNDt.jpg"
	},
	"/assets/colourwash-Cq0ExKOk.jpg": {
		"type": "image/jpeg",
		"etag": "\"7fb66-PcSkWKDtLKbWk43dN2/IFMOyRjk\"",
		"mtime": "2026-12-24T10:14:47.016Z",
		"size": 523110,
		"path": "../public/assets/colourwash-Cq0ExKOk.jpg"
	},
	"/assets/decorative-silk(1)-I8qN3h5Q.jpeg": {
		"type": "image/jpeg",
		"etag": "\"83c0-FpvEhorm18f5P+b0mjXmCK5BCoo\"",
		"mtime": "2026-12-24T10:14:47.017Z",
		"size": 33728,
		"path": "../public/assets/decorative-silk(1)-I8qN3h5Q.jpeg"
	},
	"/assets/decorative-silk(2)-Dlqap7eW.jpeg": {
		"type": "image/jpeg",
		"etag": "\"1d0f9-kXFz44z5yWabug+dtdOprVFvZf4\"",
		"mtime": "2026-12-24T10:14:47.017Z",
		"size": 119033,
		"path": "../public/assets/decorative-silk(2)-Dlqap7eW.jpeg"
	},
	"/assets/decorative-silk(3)-CGp18KiB.jpeg": {
		"type": "image/jpeg",
		"etag": "\"9cd4-rnYgoAYQ4jSrJXttKGr5g3Kx3xI\"",
		"mtime": "2026-12-24T10:14:47.018Z",
		"size": 40148,
		"path": "../public/assets/decorative-silk(3)-CGp18KiB.jpeg"
	},
	"/assets/decorative-silk(4)-CDyvI9lh.jpeg": {
		"type": "image/jpeg",
		"etag": "\"c1c6-Cd+MqIMUJKwWeJoiT8Jj4aYhLnk\"",
		"mtime": "2026-12-24T10:14:47.018Z",
		"size": 49606,
		"path": "../public/assets/decorative-silk(4)-CDyvI9lh.jpeg"
	},
	"/assets/Df6TF1dBXtO-B6Z53yXG.jpg": {
		"type": "image/jpeg",
		"etag": "\"11b6e-0kf2cDBUPP2Wb2M47zQKQHUfiYY\"",
		"mtime": "2026-12-24T10:14:46.949Z",
		"size": 72558,
		"path": "../public/assets/Df6TF1dBXtO-B6Z53yXG.jpg"
	},
	"/assets/DgAe2T2sYzF-BnbWx4pP.jpg": {
		"type": "image/jpeg",
		"etag": "\"8d48-96PiVmZcNeTrHdF1MjjZe5Y/gtk\"",
		"mtime": "2026-12-24T10:14:46.950Z",
		"size": 36168,
		"path": "../public/assets/DgAe2T2sYzF-BnbWx4pP.jpg"
	},
	"/assets/9-CaFtXzc0.jpg": {
		"type": "image/jpeg",
		"etag": "\"e8348-/deoH85pw6IytlnlMcSvWtDdbTI\"",
		"mtime": "2026-12-24T10:14:46.920Z",
		"size": 951112,
		"path": "../public/assets/9-CaFtXzc0.jpg"
	},
	"/assets/DgcnEBiMvIy-Bz3r7wLX.jpg": {
		"type": "image/jpeg",
		"etag": "\"703b-Q9tZ9s0QNE/ggvpln7+AInBYWcw\"",
		"mtime": "2026-12-24T10:14:46.952Z",
		"size": 28731,
		"path": "../public/assets/DgcnEBiMvIy-Bz3r7wLX.jpg"
	},
	"/assets/DgH1sRLsEAd-DRmwkEh6.jpg": {
		"type": "image/jpeg",
		"etag": "\"6403-lSHLvdxakuB5UKHOI/r4VqAVrRI\"",
		"mtime": "2026-12-24T10:14:46.950Z",
		"size": 25603,
		"path": "../public/assets/DgH1sRLsEAd-DRmwkEh6.jpg"
	},
	"/assets/Dght99VhI3H-CpctMcH9.jpg": {
		"type": "image/jpeg",
		"etag": "\"a963-V+x7ZjFSK/HVQgCjFHzJJU5WCTY\"",
		"mtime": "2026-12-24T10:14:46.953Z",
		"size": 43363,
		"path": "../public/assets/Dght99VhI3H-CpctMcH9.jpg"
	},
	"/assets/DgSQhDFzxDF-VW2f5Yel.jpg": {
		"type": "image/jpeg",
		"etag": "\"edce-hMbOhkfwMoI8ygo0JbMblHIdyHA\"",
		"mtime": "2026-12-24T10:14:46.951Z",
		"size": 60878,
		"path": "../public/assets/DgSQhDFzxDF-VW2f5Yel.jpg"
	},
	"/assets/DgXdEpBMNao-CHCxdJHn.jpg": {
		"type": "image/jpeg",
		"etag": "\"5a1b-jqzXq/gu9AXrNVfbmOnhrdTSc7s\"",
		"mtime": "2026-12-24T10:14:46.952Z",
		"size": 23067,
		"path": "../public/assets/DgXdEpBMNao-CHCxdJHn.jpg"
	},
	"/assets/Dgt186muQKM-ypx8kw8H.jpg": {
		"type": "image/jpeg",
		"etag": "\"92a0-9KDrbiqkscgX8FwVbspf5h05yT4\"",
		"mtime": "2026-12-24T10:14:46.957Z",
		"size": 37536,
		"path": "../public/assets/Dgt186muQKM-ypx8kw8H.jpg"
	},
	"/assets/DgXLoU7go-m-CPJoQiWv.jpg": {
		"type": "image/jpeg",
		"etag": "\"cb02-sEecjqUnmbY0VFxJMfFv+CtgwgA\"",
		"mtime": "2026-12-24T10:14:46.952Z",
		"size": 51970,
		"path": "../public/assets/DgXLoU7go-m-CPJoQiWv.jpg"
	},
	"/assets/DhPPHMkBFdk-AuEDUEZh.jpg": {
		"type": "image/jpeg",
		"etag": "\"856d-+Yd3Z99Ji6+Tkdyc0b0IxdISGzw\"",
		"mtime": "2026-12-24T10:14:46.959Z",
		"size": 34157,
		"path": "../public/assets/DhPPHMkBFdk-AuEDUEZh.jpg"
	},
	"/assets/9-DrZ6P_Ec.jpg": {
		"type": "image/jpeg",
		"etag": "\"105bd0-IY8cmET0MyUlMGVrIq9NMrlQ70Q\"",
		"mtime": "2026-12-24T10:14:46.929Z",
		"size": 1072080,
		"path": "../public/assets/9-DrZ6P_Ec.jpg"
	},
	"/assets/drag (4)-BBGyhN2T.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b14f-eJzFf4SP+4wVdWkp2zx0gNzCd7M\"",
		"mtime": "2026-12-24T10:14:47.020Z",
		"size": 110927,
		"path": "../public/assets/drag (4)-BBGyhN2T.jpg"
	},
	"/assets/drag (3)-CqnnCLvM.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ed2a-B2h/ik0vJOnjqphHEbVZ0dx2Lb0\"",
		"mtime": "2026-12-24T10:14:47.020Z",
		"size": 126250,
		"path": "../public/assets/drag (3)-CqnnCLvM.jpg"
	},
	"/assets/drag (5)-NXCXP8VF.jpg": {
		"type": "image/jpeg",
		"etag": "\"3022c-FFcbkMsal5bVduxxbYAUeWWSGGQ\"",
		"mtime": "2026-12-24T10:14:47.020Z",
		"size": 197164,
		"path": "../public/assets/drag (5)-NXCXP8VF.jpg"
	},
	"/assets/drag (6)-BLPNDEdA.jpg": {
		"type": "image/jpeg",
		"etag": "\"2e7c3-oVpZTIOoZSwWcU4J8AywCnyBDwM\"",
		"mtime": "2026-12-24T10:14:47.021Z",
		"size": 190403,
		"path": "../public/assets/drag (6)-BLPNDEdA.jpg"
	},
	"/assets/drag (7)-DC9_BvVz.jpg": {
		"type": "image/jpeg",
		"etag": "\"20a94-S9H0bNjA9lvOzvFO7AJ8tnuawtU\"",
		"mtime": "2026-12-24T10:14:47.022Z",
		"size": 133780,
		"path": "../public/assets/drag (7)-DC9_BvVz.jpg"
	},
	"/assets/finish-colour-wash-BI0rUlBm.jpg": {
		"type": "image/jpeg",
		"etag": "\"1538b-HQFQTT0x1qZxFFpM821Kxr6Da14\"",
		"mtime": "2026-12-24T10:14:47.022Z",
		"size": 86923,
		"path": "../public/assets/finish-colour-wash-BI0rUlBm.jpg"
	},
	"/assets/finish-concrete-PMHgaq6R.jpg": {
		"type": "image/jpeg",
		"etag": "\"2ef5f-twCWRBsrhxP30uOy59yfQcYVZSo\"",
		"mtime": "2026-12-24T10:14:47.022Z",
		"size": 192351,
		"path": "../public/assets/finish-concrete-PMHgaq6R.jpg"
	},
	"/assets/finish-drag-BC-mZxh5.jpg": {
		"type": "image/jpeg",
		"etag": "\"34b9b-f3xeD21pmvueTeQKV5zEIw1jPRQ\"",
		"mtime": "2026-12-24T10:14:47.023Z",
		"size": 215963,
		"path": "../public/assets/finish-drag-BC-mZxh5.jpg"
	},
	"/assets/cta-footer-BkwEKqnY.webp": {
		"type": "image/webp",
		"etag": "\"106582-2E3k8a6vAo0cRcJUqFCP4/lmVu4\"",
		"mtime": "2026-12-24T10:14:47.016Z",
		"size": 1074562,
		"path": "../public/assets/cta-footer-BkwEKqnY.webp"
	},
	"/assets/finish-metallic-BK-6LDju.jpg": {
		"type": "image/jpeg",
		"etag": "\"3e097-EW8/vv0h2o27UtxHEK4Ah2APqqY\"",
		"mtime": "2026-12-24T10:14:47.024Z",
		"size": 254103,
		"path": "../public/assets/finish-metallic-BK-6LDju.jpg"
	},
	"/assets/finish-flooring-BR6d_Uvd.jpg": {
		"type": "image/jpeg",
		"etag": "\"109e2-ZobAblIqJeWJTW17oOue/kI1VBI\"",
		"mtime": "2026-12-24T10:14:47.023Z",
		"size": 68066,
		"path": "../public/assets/finish-flooring-BR6d_Uvd.jpg"
	},
	"/assets/finish-stone-BtMVUCJf.jpg": {
		"type": "image/jpeg",
		"etag": "\"30277-OzQVz3O6O7yhPxjTYpk/0cNN2y8\"",
		"mtime": "2026-12-24T10:14:47.026Z",
		"size": 197239,
		"path": "../public/assets/finish-stone-BtMVUCJf.jpg"
	},
	"/assets/finish-pearl-silk-DieL9kvk.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dea8-2pyy8ilJT7ZIdp0H9Uf9/3PPDRM\"",
		"mtime": "2026-12-24T10:14:47.024Z",
		"size": 122536,
		"path": "../public/assets/finish-pearl-silk-DieL9kvk.jpg"
	},
	"/assets/drag (1)-CNIeDzHy.jpg": {
		"type": "image/jpeg",
		"etag": "\"8e198-J1OTkAiSJtIEuBtRT2BtmpBkTWI\"",
		"mtime": "2026-12-24T10:14:47.019Z",
		"size": 582040,
		"path": "../public/assets/drag (1)-CNIeDzHy.jpg"
	},
	"/assets/drag (2)-6UwaVEp8.jpg": {
		"type": "image/jpeg",
		"etag": "\"b415e-NuGpugKF52Qp4Yg+ZwXwCMQaDx0\"",
		"mtime": "2026-12-24T10:14:47.019Z",
		"size": 737630,
		"path": "../public/assets/drag (2)-6UwaVEp8.jpg"
	},
	"/assets/finish-stucco-1hCVedGd.jpg": {
		"type": "image/jpeg",
		"etag": "\"2633b-bktPCdwwaE9L1ZO3fuLFy/PdAik\"",
		"mtime": "2026-12-24T10:14:47.026Z",
		"size": 156475,
		"path": "../public/assets/finish-stucco-1hCVedGd.jpg"
	},
	"/assets/finish-pitted-Bd5xX__T.jpg": {
		"type": "image/jpeg",
		"etag": "\"274f0-Y4cDh+jrdXfu1tV2GgZRsDMSa7U\"",
		"mtime": "2026-12-24T10:14:47.025Z",
		"size": 161008,
		"path": "../public/assets/finish-pitted-Bd5xX__T.jpg"
	},
	"/assets/finish-terrazzo-DJpk_dB-.jpg": {
		"type": "image/jpeg",
		"etag": "\"27d58-5hJYDfVeQ3TWFDmjRPFNtWIKRko\"",
		"mtime": "2026-12-24T10:14:47.027Z",
		"size": 163160,
		"path": "../public/assets/finish-terrazzo-DJpk_dB-.jpg"
	},
	"/assets/finish-travertine-DMYPLafZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"2a1ed-U8sBPItM0r1wV6hO89gSuHDzFp4\"",
		"mtime": "2026-12-24T10:14:47.030Z",
		"size": 172525,
		"path": "../public/assets/finish-travertine-DMYPLafZ.jpg"
	},
	"/assets/finish-venetian-C27Kih21.jpg": {
		"type": "image/jpeg",
		"etag": "\"1725b-HROPdTS6NLGRdXcCd7m+PiqyyyE\"",
		"mtime": "2026-12-24T10:14:47.033Z",
		"size": 94811,
		"path": "../public/assets/finish-venetian-C27Kih21.jpg"
	},
	"/assets/flooring (1)-BwRzfZ2J.jpg": {
		"type": "image/jpeg",
		"etag": "\"19d73-CQw3TFu3YmihWY+Rt4x8QZtIjDg\"",
		"mtime": "2026-12-24T10:14:47.033Z",
		"size": 105843,
		"path": "../public/assets/flooring (1)-BwRzfZ2J.jpg"
	},
	"/assets/flooring (10)-Dn_3nFu5.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d241-QaMSn9MBFuKoLIM0SZGDYjkwQko\"",
		"mtime": "2026-12-24T10:14:47.034Z",
		"size": 119361,
		"path": "../public/assets/flooring (10)-Dn_3nFu5.jpg"
	},
	"/assets/flooring (11)-CTRf1V-2.jpg": {
		"type": "image/jpeg",
		"etag": "\"18028-l2iBc3V4yMfWJoKP79Z2ru+KhKE\"",
		"mtime": "2026-12-24T10:14:47.036Z",
		"size": 98344,
		"path": "../public/assets/flooring (11)-CTRf1V-2.jpg"
	},
	"/assets/flooring (12)-C589QTmV.jpg": {
		"type": "image/jpeg",
		"etag": "\"15ab1-j1Jo0lzVFTk6lu+1WMzhxy4HHVs\"",
		"mtime": "2026-12-24T10:14:47.036Z",
		"size": 88753,
		"path": "../public/assets/flooring (12)-C589QTmV.jpg"
	},
	"/assets/flooring (13)-U8w9TRE3.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b303-WnWMXoVXSjs52Uvkhgm/6fVYwbo\"",
		"mtime": "2026-12-24T10:14:47.038Z",
		"size": 111363,
		"path": "../public/assets/flooring (13)-U8w9TRE3.jpg"
	},
	"/assets/flooring (14)-t8cd03JC.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f2fb-piMYjpSvQCBZiW6L4hppzgMf5eo\"",
		"mtime": "2026-12-24T10:14:47.039Z",
		"size": 127739,
		"path": "../public/assets/flooring (14)-t8cd03JC.jpg"
	},
	"/assets/flooring (15)-ZaiwNcgd.jpg": {
		"type": "image/jpeg",
		"etag": "\"16d84-wwvOfWi1gVFZ4LIA1eL1a6YEvd4\"",
		"mtime": "2026-12-24T10:14:47.041Z",
		"size": 93572,
		"path": "../public/assets/flooring (15)-ZaiwNcgd.jpg"
	},
	"/assets/flooring (4)-Dr5eTU6T.jpg": {
		"type": "image/jpeg",
		"etag": "\"13e57-7g53vNqd94zdqf49xnyegq4SPAk\"",
		"mtime": "2026-12-24T10:14:47.046Z",
		"size": 81495,
		"path": "../public/assets/flooring (4)-Dr5eTU6T.jpg"
	},
	"/assets/flooring (3)-FFmt-HQe.jpg": {
		"type": "image/jpeg",
		"etag": "\"11efe-cv7T1HKiWKO9IbMj7kFJNmxX+1Y\"",
		"mtime": "2026-12-24T10:14:47.045Z",
		"size": 73470,
		"path": "../public/assets/flooring (3)-FFmt-HQe.jpg"
	},
	"/assets/flooring (2)-En2qnmXJ.jpg": {
		"type": "image/jpeg",
		"etag": "\"32f37-LK795DkSARSJAT593g7mvDltitc\"",
		"mtime": "2026-12-24T10:14:47.042Z",
		"size": 208695,
		"path": "../public/assets/flooring (2)-En2qnmXJ.jpg"
	},
	"/assets/flooring (5)-CfC3r5em.jpg": {
		"type": "image/jpeg",
		"etag": "\"13a04-uNWo+Xd23OxceKTpsNCZtRpwH58\"",
		"mtime": "2026-12-24T10:14:47.047Z",
		"size": 80388,
		"path": "../public/assets/flooring (5)-CfC3r5em.jpg"
	},
	"/assets/flooring (7)-Ch725QnE.jpg": {
		"type": "image/jpeg",
		"etag": "\"1de88-pgKwxSX9lj0g3eEXl7vc1cde7xo\"",
		"mtime": "2026-12-24T10:14:47.049Z",
		"size": 122504,
		"path": "../public/assets/flooring (7)-Ch725QnE.jpg"
	},
	"/assets/flooring (6)-3e7DpHOh.jpg": {
		"type": "image/jpeg",
		"etag": "\"144a2-djC03VQszD7fgoqqXM1XfRbMRI8\"",
		"mtime": "2026-12-24T10:14:47.048Z",
		"size": 83106,
		"path": "../public/assets/flooring (6)-3e7DpHOh.jpg"
	},
	"/assets/flooring (8)-Do36P5Tv.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ae3d-N3gXf/BWigcZ2kZYhZYvOLBHMwI\"",
		"mtime": "2026-12-24T10:14:47.050Z",
		"size": 110141,
		"path": "../public/assets/flooring (8)-Do36P5Tv.jpg"
	},
	"/assets/flooring (9)-C76uQxKq.jpg": {
		"type": "image/jpeg",
		"etag": "\"17639-4qoIlrS5GCF3TdvWq3i18sNzYRU\"",
		"mtime": "2026-12-24T10:14:47.051Z",
		"size": 95801,
		"path": "../public/assets/flooring (9)-C76uQxKq.jpg"
	},
	"/assets/index-A_Q9MDZ2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d3fc-LZzST4iDKT1110FaIKE4Lmty15g\"",
		"mtime": "2026-12-24T10:14:46.833Z",
		"size": 381948,
		"path": "../public/assets/index-A_Q9MDZ2.js"
	},
	"/assets/hero image-BIBNJG1X.webp": {
		"type": "image/webp",
		"etag": "\"2e4c2-YVXxB5eGnvRrSixokOw+05YMdGE\"",
		"mtime": "2026-12-24T10:14:47.051Z",
		"size": 189634,
		"path": "../public/assets/hero image-BIBNJG1X.webp"
	},
	"/assets/limecoats-mark-CoT_xuYT.png": {
		"type": "image/png",
		"etag": "\"1db31-8MFOTIqfZ15oH3e+8CzGUhvyAHs\"",
		"mtime": "2026-12-24T10:14:47.052Z",
		"size": 121649,
		"path": "../public/assets/limecoats-mark-CoT_xuYT.png"
	},
	"/assets/metallic (1)-D3e2dA3a.jpg": {
		"type": "image/jpeg",
		"etag": "\"3bd46-NKFR9jmHuPANOpImhLbusUSdlaI\"",
		"mtime": "2026-12-24T10:14:47.052Z",
		"size": 245062,
		"path": "../public/assets/metallic (1)-D3e2dA3a.jpg"
	},
	"/assets/metallic (2)-B3wOGhdC.jpg": {
		"type": "image/jpeg",
		"etag": "\"31133-kI4p8752SQnauGZp4Jyz7HdLoV0\"",
		"mtime": "2026-12-24T10:14:47.053Z",
		"size": 201011,
		"path": "../public/assets/metallic (2)-B3wOGhdC.jpg"
	},
	"/assets/metallic (3)-Bg_6OQXG.jpg": {
		"type": "image/jpeg",
		"etag": "\"27dbe-uat7+qw9+8q0dCLas78touxs0d0\"",
		"mtime": "2026-12-24T10:14:47.054Z",
		"size": 163262,
		"path": "../public/assets/metallic (3)-Bg_6OQXG.jpg"
	},
	"/assets/metallic (4)-C9UG2YqE.jpg": {
		"type": "image/jpeg",
		"etag": "\"2ff2a-U88f9pwbSrt3SC6IxCrDzW1Bcac\"",
		"mtime": "2026-12-24T10:14:47.054Z",
		"size": 196394,
		"path": "../public/assets/metallic (4)-C9UG2YqE.jpg"
	},
	"/assets/Dosti Elite - Sion-B_Uwuqsh.mp4": {
		"type": "video/mp4",
		"etag": "\"2d5731-z5INkfdWOWeEaNL4MO5SzOj9gGU\"",
		"mtime": "2026-12-24T10:14:46.965Z",
		"size": 2971441,
		"path": "../public/assets/Dosti Elite - Sion-B_Uwuqsh.mp4"
	},
	"/assets/Elegant Beige Dining Room with Archways-irbWX-G8.png": {
		"type": "image/png",
		"etag": "\"2147dc-mw6WR27Km1doLMEDP95HNq/Qyvk\"",
		"mtime": "2026-12-24T10:14:46.969Z",
		"size": 2181084,
		"path": "../public/assets/Elegant Beige Dining Room with Archways-irbWX-G8.png"
	},
	"/assets/metallic (5)-BJP7f2yJ.jpg": {
		"type": "image/jpeg",
		"etag": "\"2588e-bmP+Xfj0hbl48usFRLInCYaUYSM\"",
		"mtime": "2026-12-24T10:14:47.055Z",
		"size": 153742,
		"path": "../public/assets/metallic (5)-BJP7f2yJ.jpg"
	},
	"/assets/pearl_silk (2)-CIn214xi.jpg": {
		"type": "image/jpeg",
		"etag": "\"13be7-ic0zn+129h4PFLfZKsETSh3Cwl8\"",
		"mtime": "2026-12-24T10:14:47.056Z",
		"size": 80871,
		"path": "../public/assets/pearl_silk (2)-CIn214xi.jpg"
	},
	"/assets/pearl_silk (3)-CosvEfuX.jpg": {
		"type": "image/jpeg",
		"etag": "\"2e6da-4MORkOW3LCWqXZK3jQ8BrJJIBRU\"",
		"mtime": "2026-12-24T10:14:47.056Z",
		"size": 190170,
		"path": "../public/assets/pearl_silk (3)-CosvEfuX.jpg"
	},
	"/assets/pearl_silk (4)-Dx49pM2t.jpg": {
		"type": "image/jpeg",
		"etag": "\"33256-+kmnPQ2jaUBhnBl+nJkAMaT/3LI\"",
		"mtime": "2026-12-24T10:14:47.057Z",
		"size": 209494,
		"path": "../public/assets/pearl_silk (4)-Dx49pM2t.jpg"
	},
	"/assets/Chaudhary Garments-uCwR3OBL.mp4": {
		"type": "video/mp4",
		"etag": "\"4771e5-m17co7nkDGoFDagduwS/DsiCBZU\"",
		"mtime": "2026-12-24T10:14:46.946Z",
		"size": 4682213,
		"path": "../public/assets/Chaudhary Garments-uCwR3OBL.mp4"
	},
	"/assets/pearl_silk (5)-B3tj5_r9.jpg": {
		"type": "image/jpeg",
		"etag": "\"34728-4dEFBk1FwRv5AM4JVLsCBQtQ/xo\"",
		"mtime": "2026-12-24T10:14:47.057Z",
		"size": 214824,
		"path": "../public/assets/pearl_silk (5)-B3tj5_r9.jpg"
	},
	"/assets/pitted (1)-CBbPzAz-.jpg": {
		"type": "image/jpeg",
		"etag": "\"2fa8c-AvWhSYmU6E3+R0L+/t36hkzP3XU\"",
		"mtime": "2026-12-24T10:14:47.058Z",
		"size": 195212,
		"path": "../public/assets/pitted (1)-CBbPzAz-.jpg"
	},
	"/assets/pitted (2)-DsxknSf4.jpg": {
		"type": "image/jpeg",
		"etag": "\"27158-eXx+vGoiQVnl5P07dhfLtdVtQlk\"",
		"mtime": "2026-12-24T10:14:47.058Z",
		"size": 160088,
		"path": "../public/assets/pitted (2)-DsxknSf4.jpg"
	},
	"/assets/project-lines-KbpXhKyN.png": {
		"type": "image/png",
		"etag": "\"17e70-4z7wsRk4M88J6SwvsBDB0ZXDebk\"",
		"mtime": "2026-12-24T10:14:47.059Z",
		"size": 97904,
		"path": "../public/assets/project-lines-KbpXhKyN.png"
	},
	"/assets/projects-BZzNvabW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1022-jbEXcgaqKLOa8IJcezBzcjwpAnU\"",
		"mtime": "2026-12-24T10:14:46.834Z",
		"size": 4130,
		"path": "../public/assets/projects-BZzNvabW.js"
	},
	"/assets/rough_concrete (1)-A1XfgFx6.jpg": {
		"type": "image/jpeg",
		"etag": "\"2f9eb-Ku1Y5yKKZy9e0xzCV7IGtDbAtNE\"",
		"mtime": "2026-12-24T10:14:47.060Z",
		"size": 195051,
		"path": "../public/assets/rough_concrete (1)-A1XfgFx6.jpg"
	},
	"/assets/rough_concrete (10)-CNokrRYv.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b247-bWPNP0oq2EMemY/v48jIE7zOJuE\"",
		"mtime": "2026-12-24T10:14:47.063Z",
		"size": 111175,
		"path": "../public/assets/rough_concrete (10)-CNokrRYv.jpg"
	},
	"/assets/DB Woods - Goregaon-BBvGF0m3.mp4": {
		"type": "video/mp4",
		"etag": "\"4921b5-LM6ZBu/PEMe3LkAJkJj3LIg9Sss\"",
		"mtime": "2026-12-24T10:14:46.949Z",
		"size": 4792757,
		"path": "../public/assets/DB Woods - Goregaon-BBvGF0m3.mp4"
	},
	"/assets/rough_concrete (2)-DUoDDW-x.jpg": {
		"type": "image/jpeg",
		"etag": "\"2a41a-/vnL2cv7+yQtrUzp7s+jWvCCc/M\"",
		"mtime": "2026-12-24T10:14:47.064Z",
		"size": 173082,
		"path": "../public/assets/rough_concrete (2)-DUoDDW-x.jpg"
	},
	"/assets/rough_concrete (3)-DMZSmuSK.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a95a-FPdPsBAZzHfj+TPyHls6P4z9l2E\"",
		"mtime": "2026-12-24T10:14:47.065Z",
		"size": 108890,
		"path": "../public/assets/rough_concrete (3)-DMZSmuSK.jpg"
	},
	"/assets/rough_concrete (4)-LtP_s9EC.jpg": {
		"type": "image/jpeg",
		"etag": "\"2b95f-K+itjw2MsXpN4T+GLtlT7ZPQVSQ\"",
		"mtime": "2026-12-24T10:14:47.065Z",
		"size": 178527,
		"path": "../public/assets/rough_concrete (4)-LtP_s9EC.jpg"
	},
	"/assets/rough_concrete (6)-BUdrvrzJ.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f376-TzAwvukWkMLbhqWL7RnOAfDbsHA\"",
		"mtime": "2026-12-24T10:14:47.066Z",
		"size": 127862,
		"path": "../public/assets/rough_concrete (6)-BUdrvrzJ.jpg"
	},
	"/assets/rough_concrete (5)-Dxa3MpMR.jpg": {
		"type": "image/jpeg",
		"etag": "\"200f9-rzloSSAeRipdXugrvQ+rMQrQ7uM\"",
		"mtime": "2026-12-24T10:14:47.066Z",
		"size": 131321,
		"path": "../public/assets/rough_concrete (5)-Dxa3MpMR.jpg"
	},
	"/assets/rough_concrete (7)-BJV6bBGE.jpg": {
		"type": "image/jpeg",
		"etag": "\"261ce-4bekUgfudpk0HT3w2lhiZaJTdfc\"",
		"mtime": "2026-12-24T10:14:47.067Z",
		"size": 156110,
		"path": "../public/assets/rough_concrete (7)-BJV6bBGE.jpg"
	},
	"/assets/rough_concrete (8)-foqQzLO9.jpg": {
		"type": "image/jpeg",
		"etag": "\"1db4d-CXgGaI1SfoB+krBC6U5xdflRmxc\"",
		"mtime": "2026-12-24T10:14:47.067Z",
		"size": 121677,
		"path": "../public/assets/rough_concrete (8)-foqQzLO9.jpg"
	},
	"/assets/rough_concrete (9)-D8vMxDlM.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f78a-TenC5HpBS67W3YsIKNqGo1HOfDQ\"",
		"mtime": "2026-12-24T10:14:47.067Z",
		"size": 128906,
		"path": "../public/assets/rough_concrete (9)-D8vMxDlM.jpg"
	},
	"/assets/rough_stone_finish (2)-DXi1kAMY.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e966-ZCyjeVOwq07FtJ4Cg7Jqm1wv8MQ\"",
		"mtime": "2026-12-24T10:14:47.068Z",
		"size": 125286,
		"path": "../public/assets/rough_stone_finish (2)-DXi1kAMY.jpg"
	},
	"/assets/pearl_silk (1)-DEjXcsp2.jpg": {
		"type": "image/jpeg",
		"etag": "\"98a95-Mo+rPH+cRf/tzd/ebgTV0vTlnA0\"",
		"mtime": "2026-12-24T10:14:47.055Z",
		"size": 625301,
		"path": "../public/assets/pearl_silk (1)-DEjXcsp2.jpg"
	},
	"/assets/rough_stone_finish (4)-CdScCxAC.jpg": {
		"type": "image/jpeg",
		"etag": "\"28c53-X7mGQHfjzok1oRJlvXV4GL8DKEM\"",
		"mtime": "2026-12-24T10:14:47.068Z",
		"size": 166995,
		"path": "../public/assets/rough_stone_finish (4)-CdScCxAC.jpg"
	},
	"/assets/rough_stone_finish (5)-BtbNRCOZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"30570-l1H5HkzWwjM07tOKZPCd2qselss\"",
		"mtime": "2026-12-24T10:14:47.069Z",
		"size": 198e3,
		"path": "../public/assets/rough_stone_finish (5)-BtbNRCOZ.jpg"
	},
	"/assets/rough_stone_finish (7)-NxgJG3J8.jpg": {
		"type": "image/jpeg",
		"etag": "\"2f696-jD2kCyhlhPQwcolhtIapyfxtvrM\"",
		"mtime": "2026-12-24T10:14:47.070Z",
		"size": 194198,
		"path": "../public/assets/rough_stone_finish (7)-NxgJG3J8.jpg"
	},
	"/assets/rough_stone_finish (6)-SrU8sVFL.jpg": {
		"type": "image/jpeg",
		"etag": "\"24572-W1GhSw+pYpdL9JapkeeArhJHjl4\"",
		"mtime": "2026-12-24T10:14:47.069Z",
		"size": 148850,
		"path": "../public/assets/rough_stone_finish (6)-SrU8sVFL.jpg"
	},
	"/assets/rough_stone_finish (8)-CR7inKwn.jpg": {
		"type": "image/jpeg",
		"etag": "\"24cee-MrWNgMkFxfVU87bFmQb6EL3ZwDU\"",
		"mtime": "2026-12-24T10:14:47.070Z",
		"size": 150766,
		"path": "../public/assets/rough_stone_finish (8)-CR7inKwn.jpg"
	},
	"/assets/routes-DOJLgQux.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"95ea-6BJBy6YNt9ar6bBzVtH4SZ77R1A\"",
		"mtime": "2026-12-24T10:14:46.835Z",
		"size": 38378,
		"path": "../public/assets/routes-DOJLgQux.js"
	},
	"/assets/silver-silk-Bbi1-z3u.jpg": {
		"type": "image/jpeg",
		"etag": "\"3bfc0-hBW1mDVbXH4kDCXYpuI6dnojFC8\"",
		"mtime": "2026-12-24T10:14:47.071Z",
		"size": 245696,
		"path": "../public/assets/silver-silk-Bbi1-z3u.jpg"
	},
	"/assets/SiteHeader-CVHGyWzZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8237-gAB7oVk/eFtRai6izYenHZrgXwQ\"",
		"mtime": "2026-12-24T10:14:46.834Z",
		"size": 33335,
		"path": "../public/assets/SiteHeader-CVHGyWzZ.js"
	},
	"/assets/Amit Banka -Raheja Classique-D49cR7CH.mp4": {
		"type": "video/mp4",
		"etag": "\"64a362-b62ot6q6w4W0ajF12uP0Q9XYrYs\"",
		"mtime": "2026-12-24T10:14:46.940Z",
		"size": 6595426,
		"path": "../public/assets/Amit Banka -Raheja Classique-D49cR7CH.mp4"
	},
	"/assets/Capacite Infraprojects ltd Chembur-93hqcjVI.mp4": {
		"type": "video/mp4",
		"etag": "\"658ae1-5yY1qc6RGSNR415traVanlfvLSU\"",
		"mtime": "2026-12-24T10:14:46.944Z",
		"size": 6654689,
		"path": "../public/assets/Capacite Infraprojects ltd Chembur-93hqcjVI.mp4"
	},
	"/assets/smooth_concrete (1)-B4C6YJrA.jpg": {
		"type": "image/jpeg",
		"etag": "\"4ae3-i+KXG5rd00NNtg38S/pEl5es3VI\"",
		"mtime": "2026-12-24T10:14:47.071Z",
		"size": 19171,
		"path": "../public/assets/smooth_concrete (1)-B4C6YJrA.jpg"
	},
	"/assets/smooth_concrete (2)-Dwjw_8R3.jpg": {
		"type": "image/jpeg",
		"etag": "\"30629-AjrqBEEyl2gMrvwg9fmaYlPw+aI\"",
		"mtime": "2026-12-24T10:14:47.072Z",
		"size": 198185,
		"path": "../public/assets/smooth_concrete (2)-Dwjw_8R3.jpg"
	},
	"/assets/smooth_concrete (4)-BgrqRy1C.jpg": {
		"type": "image/jpeg",
		"etag": "\"cbd4-VDpmDQab/q/whO8jcmoyRTxuQ0g\"",
		"mtime": "2026-12-24T10:14:47.073Z",
		"size": 52180,
		"path": "../public/assets/smooth_concrete (4)-BgrqRy1C.jpg"
	},
	"/assets/smooth_concrete (5)-CPzf5zv9.jpg": {
		"type": "image/jpeg",
		"etag": "\"20238-LSmIj9Pi1MOnhS/JHUAAIHOjbSQ\"",
		"mtime": "2026-12-24T10:14:47.073Z",
		"size": 131640,
		"path": "../public/assets/smooth_concrete (5)-CPzf5zv9.jpg"
	},
	"/assets/smooth_concrete (3)-D7PcAPa-.jpg": {
		"type": "image/jpeg",
		"etag": "\"50094-+vRtRPww+XVG95RJkAGfZxfEMCA\"",
		"mtime": "2026-12-24T10:14:47.072Z",
		"size": 327828,
		"path": "../public/assets/smooth_concrete (3)-D7PcAPa-.jpg"
	},
	"/assets/smooth_concrete (6)-B8rzyJDd.jpg": {
		"type": "image/jpeg",
		"etag": "\"17bc4-kkOKvU9AfMRznQVfEP7ylBXMzCk\"",
		"mtime": "2026-12-24T10:14:47.074Z",
		"size": 97220,
		"path": "../public/assets/smooth_concrete (6)-B8rzyJDd.jpg"
	},
	"/assets/2-6CeN-J5s.jpg": {
		"type": "image/jpeg",
		"etag": "\"8d1a73-mfSbh767Vj2EPd4QbQ7c2HToh2w\"",
		"mtime": "2026-12-24T10:14:46.882Z",
		"size": 9247347,
		"path": "../public/assets/2-6CeN-J5s.jpg"
	},
	"/assets/smooth_concrete (8)-BYcpuDTZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"3071f-iMf2aDaQCFtxOhHN/jcSXm7LI88\"",
		"mtime": "2026-12-24T10:14:47.074Z",
		"size": 198431,
		"path": "../public/assets/smooth_concrete (8)-BYcpuDTZ.jpg"
	},
	"/assets/styles-BkAB_VIf.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a2b4-JhA2ravvP/6d2+Tol0r+HeXcA+I\"",
		"mtime": "2026-12-24T10:14:47.075Z",
		"size": 107188,
		"path": "../public/assets/styles-BkAB_VIf.css"
	},
	"/assets/9-DWm5_6kW.jpg": {
		"type": "image/jpeg",
		"etag": "\"7ed17c-ocVsugfRLigPDqnl9STE/5xnc38\"",
		"mtime": "2026-12-24T10:14:46.927Z",
		"size": 8311164,
		"path": "../public/assets/9-DWm5_6kW.jpg"
	},
	"/assets/Minimalist Sage Green Living Room-BUDN_nf1.png": {
		"type": "image/png",
		"etag": "\"251f7f-Rar3WslXSo1TtbJhZiCwdatS2/Q\"",
		"mtime": "2026-12-24T10:14:46.974Z",
		"size": 2432895,
		"path": "../public/assets/Minimalist Sage Green Living Room-BUDN_nf1.png"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (1)-jfp5Esc3.jpeg": {
		"type": "image/jpeg",
		"etag": "\"41e55-j9HJpxutGibswoXt6WPgiIHtKHo\"",
		"mtime": "2026-12-24T10:14:47.000Z",
		"size": 269909,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (1)-jfp5Esc3.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (2)-51YiAV7w.jpeg": {
		"type": "image/jpeg",
		"etag": "\"3acf6-mBLSRsAWgCpimwsfQvExjsBCu9M\"",
		"mtime": "2026-12-24T10:14:47.002Z",
		"size": 240886,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (2)-51YiAV7w.jpeg"
	},
	"/assets/7-BF_A03PL.jpg": {
		"type": "image/jpeg",
		"etag": "\"91733a-vqv719rtpSU0lcaoaiKV0qhl8q0\"",
		"mtime": "2026-12-24T10:14:46.911Z",
		"size": 9532218,
		"path": "../public/assets/7-BF_A03PL.jpg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (3)-BNxts71E.jpeg": {
		"type": "image/jpeg",
		"etag": "\"3b55b-e1/MOrZahi7Od25wQl9srH51oG8\"",
		"mtime": "2026-12-24T10:14:47.002Z",
		"size": 243035,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (3)-BNxts71E.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (4)-GDkxBNJY.jpeg": {
		"type": "image/jpeg",
		"etag": "\"3378d-r13gi1tswIwincYSflHzw7hMw0k\"",
		"mtime": "2026-12-24T10:14:47.003Z",
		"size": 210829,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (4)-GDkxBNJY.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (5)-a9oM2Ej8.jpeg": {
		"type": "image/jpeg",
		"etag": "\"3d925-/axtFCEkO797kYyibVQGr3QSXrA\"",
		"mtime": "2026-12-24T10:14:47.004Z",
		"size": 252197,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (5)-a9oM2Ej8.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (6)-_pimET_7.jpeg": {
		"type": "image/jpeg",
		"etag": "\"4751b-XqQCcd1U7Eb6W4eU7Vd+Vfm7M5w\"",
		"mtime": "2026-12-24T10:14:47.005Z",
		"size": 292123,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (6)-_pimET_7.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (7)-r1mDUY_O.jpeg": {
		"type": "image/jpeg",
		"etag": "\"4ca10-MqwGAOWoYFRo9Ps6MSs/qU0P/LQ\"",
		"mtime": "2026-12-24T10:14:47.006Z",
		"size": 313872,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM (7)-r1mDUY_O.jpeg"
	},
	"/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM-CFyYIRQj.jpeg": {
		"type": "image/jpeg",
		"etag": "\"57ece-SdIo4csyxpylS9zWC8Na7EyFPCA\"",
		"mtime": "2026-12-24T10:14:47.006Z",
		"size": 360142,
		"path": "../public/assets/WhatsApp Image 2026-10-26 at 2.34.45 PM-CFyYIRQj.jpeg"
	},
	"/assets/about_us_2-Bh1ca_6A.png": {
		"type": "image/png",
		"etag": "\"8198ee-DB49d6OXGlPWM9XsykijScfIegk\"",
		"mtime": "2026-12-24T10:14:47.014Z",
		"size": 8493294,
		"path": "../public/assets/about_us_2-Bh1ca_6A.png"
	},
	"/assets/8-DrYEk_Pf.jpg": {
		"type": "image/jpeg",
		"etag": "\"9e2ab3-NFDNzIfs6/4w5cNOMXXmxnNGkzc\"",
		"mtime": "2026-12-24T10:14:46.917Z",
		"size": 10365619,
		"path": "../public/assets/8-DrYEk_Pf.jpg"
	},
	"/assets/about_us_1-xFFBcvmz.png": {
		"type": "image/png",
		"etag": "\"8a194b-Mjm9n9fX9y53uXATpigQbBd0ij8\"",
		"mtime": "2026-12-24T10:14:47.011Z",
		"size": 9050443,
		"path": "../public/assets/about_us_1-xFFBcvmz.png"
	},
	"/assets/thumbnail-BHMri7-z.jpg": {
		"type": "image/jpeg",
		"etag": "\"146f59-qYnrmdhbq6qWUxxyi0ksjQFyBRE\"",
		"mtime": "2026-12-24T10:14:47.076Z",
		"size": 1339225,
		"path": "../public/assets/thumbnail-BHMri7-z.jpg"
	},
	"/assets/5-DoFPcO25.jpg": {
		"type": "image/jpeg",
		"etag": "\"b3527f-OaZNJwt5MddZDqR0J3Y1ONEJL9I\"",
		"mtime": "2026-12-24T10:14:46.906Z",
		"size": 11752063,
		"path": "../public/assets/5-DoFPcO25.jpg"
	},
	"/assets/vlcsnap-2026-08-22-14h07m26s560-HL4UUb4t.png": {
		"type": "image/png",
		"etag": "\"196653-RJp6Au+JW7fEqvMqEnViFKpjIvI\"",
		"mtime": "2026-12-24T10:14:47.086Z",
		"size": 1664595,
		"path": "../public/assets/vlcsnap-2026-08-22-14h07m26s560-HL4UUb4t.png"
	},
	"/assets/Akshar Juhu-C8vkTZpw.mp4": {
		"type": "video/mp4",
		"etag": "\"9cbca5-qkezys07l4EhaHtLtnATqYjU6U4\"",
		"mtime": "2026-12-24T10:14:46.936Z",
		"size": 10271909,
		"path": "../public/assets/Akshar Juhu-C8vkTZpw.mp4"
	},
	"/assets/Textured Archway with Pendant Lamp and Sofa-BMHjV93a.png": {
		"type": "image/png",
		"etag": "\"266160-T3T/ggq21/UjC6Za1sOsfKyO/ss\"",
		"mtime": "2026-12-24T10:14:46.982Z",
		"size": 2515296,
		"path": "../public/assets/Textured Archway with Pendant Lamp and Sofa-BMHjV93a.png"
	},
	"/assets/4-AQMevhmq.jpg": {
		"type": "image/jpeg",
		"etag": "\"bbda10-f/a1IWudvsudAZetw8jAuVkzWSs\"",
		"mtime": "2026-12-24T10:14:46.891Z",
		"size": 12311056,
		"path": "../public/assets/4-AQMevhmq.jpg"
	},
	"/assets/ECO Tower - Goregaon-BSh3uPWd.mp4": {
		"type": "video/mp4",
		"etag": "\"800014-I+6nnCLlUAM7XpoWaWvg3OTC3Dc\"",
		"mtime": "2026-12-24T10:14:46.968Z",
		"size": 8388628,
		"path": "../public/assets/ECO Tower - Goregaon-BSh3uPWd.mp4"
	},
	"/assets/Warm Minimalist Living Room with Arched Details-CIfJQNYW.png": {
		"type": "image/png",
		"etag": "\"28ad02-q7OOsbiDrrtU6mA6sU0ChEFMCZw\"",
		"mtime": "2026-12-24T10:14:46.999Z",
		"size": 2665730,
		"path": "../public/assets/Warm Minimalist Living Room with Arched Details-CIfJQNYW.png"
	},
	"/assets/Hanish Jani - Sejal Tower-DPkxI18G.mp4": {
		"type": "video/mp4",
		"etag": "\"6b6af7-6xI3GNr9+pNQ8/ktLYmqZwK+h8s\"",
		"mtime": "2026-12-24T10:14:46.972Z",
		"size": 7039735,
		"path": "../public/assets/Hanish Jani - Sejal Tower-DPkxI18G.mp4"
	},
	"/assets/1-B7IpAu5u.jpg": {
		"type": "image/jpeg",
		"etag": "\"de9bc8-xbCJ7vPwpRFSS4BZoqYKJGf9z3E\"",
		"mtime": "2026-12-24T10:14:46.877Z",
		"size": 14588872,
		"path": "../public/assets/1-B7IpAu5u.jpg"
	},
	"/assets/vlcsnap-2026-08-12-17h30m17s412-DklRhfXV.png": {
		"type": "image/png",
		"etag": "\"5b2eb7-EYBSasNqLMIixw6kc3W7MxAcgxk\"",
		"mtime": "2026-12-24T10:14:47.082Z",
		"size": 5975735,
		"path": "../public/assets/vlcsnap-2026-08-12-17h30m17s412-DklRhfXV.png"
	},
	"/assets/Siddhesh Pandey - Veera Desai-BildcSJW.mp4": {
		"type": "video/mp4",
		"etag": "\"773b43-rz6YyXBqGStkk+ujjWqfWFgdp+4\"",
		"mtime": "2026-12-24T10:14:46.982Z",
		"size": 7813955,
		"path": "../public/assets/Siddhesh Pandey - Veera Desai-BildcSJW.mp4"
	},
	"/assets/vlcsnap-2026-08-12-17h33m40s132-Bmo4xHrt.png": {
		"type": "image/png",
		"etag": "\"64d732-weMX/6DRF9St0p9LddeHJOZVlRQ\"",
		"mtime": "2026-12-24T10:14:47.085Z",
		"size": 6608690,
		"path": "../public/assets/vlcsnap-2026-08-12-17h33m40s132-Bmo4xHrt.png"
	},
	"/assets/The Manochas - Malad West-DEqrscQk.mp4": {
		"type": "video/mp4",
		"etag": "\"815d37-T5xDrUckD1+TFZJ1k4ELKTUc5M0\"",
		"mtime": "2026-12-24T10:14:46.996Z",
		"size": 8478007,
		"path": "../public/assets/The Manochas - Malad West-DEqrscQk.mp4"
	},
	"/assets/The 90s Project - Kala Ghoda-Cn8AvRfo.mp4": {
		"type": "video/mp4",
		"etag": "\"8f3f4b-JCsKuyPeo/elOVOXrSCg4YCNQ2A\"",
		"mtime": "2026-12-24T10:14:46.989Z",
		"size": 9387851,
		"path": "../public/assets/The 90s Project - Kala Ghoda-Cn8AvRfo.mp4"
	},
	"/assets/Richa Sharma-ZcYASzBg.mp4": {
		"type": "video/mp4",
		"etag": "\"bd0663-B9C2PB5qcFgLE5k25cVHQ7D1WnM\"",
		"mtime": "2026-12-24T10:14:46.979Z",
		"size": 12387939,
		"path": "../public/assets/Richa Sharma-ZcYASzBg.mp4"
	},
	"/assets/thumbnail-DtE8MXyX.jpg": {
		"type": "image/jpeg",
		"etag": "\"9f3dc0-mlwXEsIgMM0mPJRvPKtMiuB99EE\"",
		"mtime": "2026-12-24T10:14:47.080Z",
		"size": 10436032,
		"path": "../public/assets/thumbnail-DtE8MXyX.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_ikaBbC = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ikaBbC
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
