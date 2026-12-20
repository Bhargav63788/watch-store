import { Xt as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as findAdminSection, n as adminOrdersOptions, r as adminOverviewOptions, t as adminMeta } from "./admin-query-Ca_rSjgA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin._section-DRafqqgH.js
var $$splitComponentImporter = () => import("./admin._section-YPnLfvwW.mjs");
var Route = createFileRoute("/_authenticated/admin/$section")({
	loader: async ({ context, params }) => {
		const section = findAdminSection(params.section);
		if (!section) throw notFound();
		await context.queryClient.ensureQueryData(adminOverviewOptions);
		if (section.slug === "orders") await context.queryClient.ensureQueryData(adminOrdersOptions);
		return section;
	},
	head: ({ loaderData }) => ({ meta: adminMeta(loaderData?.title ?? "Unavailable", loaderData?.description ?? "GAJANANA administration page unavailable.") }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
