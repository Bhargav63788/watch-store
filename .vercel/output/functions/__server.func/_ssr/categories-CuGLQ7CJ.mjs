import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/categories-CuGLQ7CJ.js
var import_jsx_runtime = require_jsx_runtime();
var SplitErrorComponent = ({ error }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "p-10 text-center",
	role: "alert",
	children: error instanceof Error ? error.message : String(error)
});
//#endregion
export { SplitErrorComponent as errorComponent };
