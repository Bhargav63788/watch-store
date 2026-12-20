import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as CatalogBrowser } from "./CatalogBrowser-UTAzoO4U.mjs";
import { n as categoryQueryOptions, t as Route } from "./c._category-pqGbbZIv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/c._category-U_p15W5w.js
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const { category } = Route.useParams();
	const { data } = useSuspenseQuery(categoryQueryOptions(category));
	if (!data.category) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogBrowser, {
		title: data.category.name,
		subtitle: data.category.description,
		products: data.products
	});
}
//#endregion
export { CategoryPage as component };
