import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { r as getHomeData } from "./catalog.functions-ClcwV-fz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BmwlvL0D.js
var homeQueryOptions = queryOptions({
	queryKey: ["home-data"],
	queryFn: () => getHomeData(),
	staleTime: 6e4
});
//#endregion
export { homeQueryOptions as t };
