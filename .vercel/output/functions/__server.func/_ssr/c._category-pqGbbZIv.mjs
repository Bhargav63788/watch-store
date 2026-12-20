import { Xt as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { n as getCatalogByCategory } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/c._category-pqGbbZIv.js
var categoryQueryOptions = (categorySlug) => queryOptions({
	queryKey: ["category", categorySlug],
	queryFn: () => getCatalogByCategory({ data: { categorySlug } }),
	staleTime: 6e4
});
var $$splitComponentImporter = () => import("./c._category-U_p15W5w.mjs");
var $$splitNotFoundComponentImporter = () => import("./c._category-C5q-1Ued.mjs");
var $$splitErrorComponentImporter = () => import("./c._category-bVG6P0XS.mjs");
var Route = createFileRoute("/c/$category")({
	loader: async ({ params, context }) => {
		const data = await context.queryClient.ensureQueryData(categoryQueryOptions(params.category));
		if (!data.category) throw notFound();
		return data;
	},
	head: ({ loaderData }) => {
		const title = loaderData?.category ? `${loaderData.category.name} – GAJANANA` : "Category – GAJANANA";
		const desc = loaderData?.category?.description ?? "Explore genuine branded products stocked by Gajanana Group.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: desc
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: desc
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { categoryQueryOptions as n, Route as t };
