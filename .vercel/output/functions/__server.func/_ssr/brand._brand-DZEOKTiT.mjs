import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as brandQueryOptions, t as Route } from "./brand._brand-C8VNlA22.mjs";
import { t as CatalogBrowser } from "./CatalogBrowser-UTAzoO4U.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand._brand-DZEOKTiT.js
var import_jsx_runtime = require_jsx_runtime();
function BrandPage() {
	const { brand } = Route.useParams();
	const { data } = useSuspenseQuery(brandQueryOptions(brand));
	if (!data.brand) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogBrowser, {
		title: data.brand.name,
		subtitle: data.brand.description,
		products: data.products,
		hideBrandFilter: true
	});
}
//#endregion
export { BrandPage as component };
