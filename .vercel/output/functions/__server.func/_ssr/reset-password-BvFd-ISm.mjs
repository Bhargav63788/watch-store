import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-BvFd-ISm.js
var $$splitComponentImporter = () => import("./reset-password-W99_3jlm.mjs");
var Route = createFileRoute("/reset-password")({
	head: () => ({ meta: [
		{ title: "Set Your Password – GAJANANA" },
		{
			name: "description",
			content: "Set your GAJANANA account password securely from your email invitation or recovery link."
		},
		{
			property: "og:title",
			content: "Set Your Password – GAJANANA"
		},
		{
			property: "og:description",
			content: "Secure GAJANANA account password setup."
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
