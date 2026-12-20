import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { a as searchCatalog } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-CBhaiNV9.js
var searchQueryOptions = (q) => queryOptions({
	queryKey: ["search", q ?? ""],
	queryFn: () => searchCatalog({ data: q ? { q } : {} }),
	staleTime: 3e4
});
var $$splitComponentImporter = () => import("./search-9gkUmpSz.mjs");
var $$splitNotFoundComponentImporter = () => import("./search-iIPeKFQd.mjs");
var $$splitErrorComponentImporter = () => import("./search-BbL1Uvyp.mjs");
var Route = createFileRoute("/search")({
	validateSearch: (search) => {
		const raw = search["q"];
		return typeof raw === "string" && raw.trim() ? { q: raw.trim() } : {};
	},
	loaderDeps: ({ search }) => ({ q: search.q }),
	loader: ({ deps, context }) => context.queryClient.ensureQueryData(searchQueryOptions(deps.q)),
	head: () => ({ meta: [
		{ title: "Search – GAJANANA" },
		{
			name: "description",
			content: "Search watches, sunglasses, Prestige cookware, and Wildcraft bags at GAJANANA."
		},
		{
			property: "og:title",
			content: "Search – GAJANANA"
		},
		{
			property: "og:description",
			content: "Find genuine branded products stocked by Gajanana Group."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { searchQueryOptions as n, Route as t };
