import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as CatalogBrowser } from "./CatalogBrowser-UTAzoO4U.mjs";
import { n as searchQueryOptions, t as Route } from "./search-CBhaiNV9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-9gkUmpSz.js
var import_jsx_runtime = require_jsx_runtime();
function SearchPage() {
	const { q } = Route.useSearch();
	const { data } = useSuspenseQuery(searchQueryOptions(q));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogBrowser, {
		title: q ? `Results for “${q}”` : "All Products",
		subtitle: q ? `${data.products.length} matching item(s) in our catalogue` : "Browse the complete GAJANANA catalogue",
		products: data.products
	});
}
//#endregion
export { SearchPage as component };
