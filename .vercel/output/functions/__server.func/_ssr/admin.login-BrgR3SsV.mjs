import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-BrgR3SsV.js
var $$splitComponentImporter = () => import("./admin.login-QUkZSaT3.mjs");
var Route = createFileRoute("/admin/login")({
	validateSearch: (_search) => ({ redirect: "/admin/dashboard" }),
	head: () => ({ meta: [
		{ title: "Admin Sign In – GAJANANA" },
		{
			name: "description",
			content: "Secure email and password sign-in for approved GAJANANA administrators."
		},
		{
			property: "og:title",
			content: "Admin Sign In – GAJANANA"
		},
		{
			property: "og:description",
			content: "Restricted GAJANANA administration access."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex, nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
