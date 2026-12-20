import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { r as getHomeData } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/categories-CKTmlZ0A.js
var directoryQueryOptions = queryOptions({
	queryKey: ["home-data"],
	queryFn: () => getHomeData(),
	staleTime: 6e4
});
//#endregion
export { directoryQueryOptions as t };
