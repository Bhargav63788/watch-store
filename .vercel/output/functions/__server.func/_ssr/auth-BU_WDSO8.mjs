import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-BU_WDSO8.js
function safeRedirectPath(value, fallback = "/account") {
	if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") && !/[\u0000-\u001f]/.test(value)) return value;
	return fallback;
}
var $$splitComponentImporter = () => import("./auth-UXdmxh58.mjs");
var Route = createFileRoute("/auth")({
	validateSearch: (search) => ({ redirect: safeRedirectPath(search["redirect"]) }),
	head: () => ({ meta: [
		{ title: "Customer Account – GAJANANA" },
		{
			name: "description",
			content: "Sign in or create your GAJANANA customer account."
		},
		{
			property: "og:title",
			content: "Customer Account – GAJANANA"
		},
		{
			property: "og:description",
			content: "Sign in or create your GAJANANA customer account."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
