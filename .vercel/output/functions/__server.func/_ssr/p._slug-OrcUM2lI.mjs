import { Xt as notFound, _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { t as formatINR } from "./format-D0ndTdxO.mjs";
import { i as getProductBySlug } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/p._slug-OrcUM2lI.js
var productQueryOptions = (slug) => queryOptions({
	queryKey: ["product", slug],
	queryFn: () => getProductBySlug({ data: { slug } }),
	staleTime: 6e4
});
var $$splitComponentImporter = () => import("./p._slug-Bi90J3T0.mjs");
var $$splitNotFoundComponentImporter = () => import("./p._slug-DXhXRu3a.mjs");
var $$splitErrorComponentImporter = () => import("./p._slug-CRKAJrnJ.mjs");
var Route = createFileRoute("/p/$slug")({
	loader: async ({ params, context }) => {
		const data = await context.queryClient.ensureQueryData(productQueryOptions(params.slug));
		if (!data.product) throw notFound();
		return data;
	},
	head: ({ loaderData }) => {
		const p = loaderData?.product;
		const title = p ? `${p.name} – GAJANANA` : "Product – GAJANANA";
		const desc = p ? `${p.brand.name} ${p.name} at ${formatINR(p.selling_price)}. ${p.description}` : "Product details at GAJANANA.";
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
export { productQueryOptions as n, Route as t };
