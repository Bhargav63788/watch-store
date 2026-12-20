import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DRiDx_8F.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog.functions-ClcwV-fz.js
var getHomeData = createServerFn({ method: "GET" }).handler(createSsrRpc("0395ce149f8c11e403e553fb33fcd70df45ef2a810ba3345319ea163a63e1fa3"));
var getCatalogByCategory = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(createSsrRpc("a851b219c0dcb6ac8a752c87634278e250dd1779b22648ce6021a73fff6c8fb8"));
var getCatalogByBrand = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(createSsrRpc("6d48c8c6bd585e067f1fe5aac854f4632347f0d513e8ad7b7b5484f15d1a1e95"));
var getProductBySlug = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(createSsrRpc("338e414efdb61533c60e3c1671e7aea82e763a0409c4afad4a1f474e3d8c65ce"));
var searchCatalog = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(createSsrRpc("47feaf6198706239256bc65dde0ed38218ce34662c738113dbf161af496d28c1"));
//#endregion
export { searchCatalog as a, getProductBySlug as i, getCatalogByCategory as n, getHomeData as r, getCatalogByBrand as t };
