//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-D51meVWf.js
var manifest = {
	"0395ce149f8c11e403e553fb33fcd70df45ef2a810ba3345319ea163a63e1fa3": {
		functionName: "getHomeData_createServerFn_handler",
		importer: () => import("./_ssr/catalog.functions-DCqL9nhk.mjs")
	},
	"1644193ea36ea87a53f7462271474b19ac3762d0977b0ccee9dc35c43c5997c4": {
		functionName: "updateMyProfile_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-BW5w3EpG.mjs")
	},
	"1ae6efc48c73c0dfd9aa1ca0a80665155747a4c7114bfc0806c3d42171bc004c": {
		functionName: "getAdminStatus_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-BW5w3EpG.mjs")
	},
	"338e414efdb61533c60e3c1671e7aea82e763a0409c4afad4a1f474e3d8c65ce": {
		functionName: "getProductBySlug_createServerFn_handler",
		importer: () => import("./_ssr/catalog.functions-DCqL9nhk.mjs")
	},
	"3e52bad17bce8b895154b41183e3ca1ca6e12d9ea2d821c70d23d7262502a760": {
		functionName: "placeCustomerOrder_createServerFn_handler",
		importer: () => import("./_ssr/orders.functions-fyvc2zNa.mjs")
	},
	"47feaf6198706239256bc65dde0ed38218ce34662c738113dbf161af496d28c1": {
		functionName: "searchCatalog_createServerFn_handler",
		importer: () => import("./_ssr/catalog.functions-DCqL9nhk.mjs")
	},
	"486dc6599f097dd089a036676de7de17b6b1756d17e92f133e65ffc484fa1be0": {
		functionName: "getPendingAdminOrders_createServerFn_handler",
		importer: () => import("./_ssr/orders.functions-fyvc2zNa.mjs")
	},
	"6d48c8c6bd585e067f1fe5aac854f4632347f0d513e8ad7b7b5484f15d1a1e95": {
		functionName: "getCatalogByBrand_createServerFn_handler",
		importer: () => import("./_ssr/catalog.functions-DCqL9nhk.mjs")
	},
	"98193c088815d6bbdd4155ffbad4b125116e51df7ef81d3d6aef43156e028e01": {
		functionName: "getAdminOverview_createServerFn_handler",
		importer: () => import("./_ssr/admin.functions-CtZUjoi0.mjs")
	},
	"a851b219c0dcb6ac8a752c87634278e250dd1779b22648ce6021a73fff6c8fb8": {
		functionName: "getCatalogByCategory_createServerFn_handler",
		importer: () => import("./_ssr/catalog.functions-DCqL9nhk.mjs")
	},
	"be0887b15df7179b8095ae56f99f2b81a829e2e8a3f0dc1f9030218132cd29b8": {
		functionName: "getMyAccount_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-BW5w3EpG.mjs")
	},
	"f3dbc298d2ef40b01c9507db8c8018235b2ae684f7c0ef834eeca1906c03ac67": {
		functionName: "getAdminOrders_createServerFn_handler",
		importer: () => import("./_ssr/orders.functions-fyvc2zNa.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
