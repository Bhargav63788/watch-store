import { Xt as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { t as getCatalogByBrand } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand._brand-C8VNlA22.js
var brandQueryOptions = (brandSlug) => queryOptions({
	queryKey: ["brand", brandSlug],
	queryFn: () => getCatalogByBrand({ data: { brandSlug } }),
	staleTime: 6e4
});
var $$splitComponentImporter = () => import("./brand._brand-DZEOKTiT.mjs");
var $$splitNotFoundComponentImporter = () => import("./brand._brand-BgbH_Pd4.mjs");
var $$splitErrorComponentImporter = () => import("./brand._brand-DTZtp_y0.mjs");
var Route = createFileRoute("/brand/$brand")({
	loader: async ({ params, context }) => {
		const data = await context.queryClient.ensureQueryData(brandQueryOptions(params.brand));
		if (!data.brand) throw notFound();
		return data;
	},
	head: ({ loaderData }) => {
		const title = loaderData?.brand ? `${loaderData.brand.name} – GAJANANA` : "Brand – GAJANANA";
		const desc = loaderData?.brand?.description ?? "Shop authentic brand collections at GAJANANA.";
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
export { brandQueryOptions as n, Route as t };
