import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DRiDx_8F.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { n as getPendingAdminOrders, t as getAdminOrders } from "./demo-orders-COHJjAqL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-query-Ca_rSjgA.js
var adminSections = [
	{
		slug: "products",
		title: "Products",
		description: "Your product catalogue and listing status."
	},
	{
		slug: "orders",
		title: "Orders",
		description: "Customer purchases and order fulfilment."
	},
	{
		slug: "customers",
		title: "Customers",
		description: "Registered customer profiles."
	},
	{
		slug: "payments",
		title: "Payments",
		description: "Payment collections and reconciliation."
	},
	{
		slug: "inventory",
		title: "Inventory",
		description: "Stock quantities across your catalogue."
	},
	{
		slug: "delivery",
		title: "Delivery",
		description: "Bengaluru delivery and serviceable PIN codes."
	},
	{
		slug: "offers",
		title: "Offers",
		description: "Approved promotions and campaign records."
	},
	{
		slug: "reports",
		title: "Reports",
		description: "Catalogue and inventory overview."
	}
];
function findAdminSection(slug) {
	return adminSections.find((section) => section.slug === slug);
}
function isAdminPath(pathname) {
	return pathname === "/admin" || pathname.startsWith("/admin/");
}
function adminMeta(title, description) {
	return [
		{ title: `${title} – GAJANANA Admin` },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: `${title} – GAJANANA Admin`
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex, nofollow"
		}
	];
}
var getAdminOverview = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("98193c088815d6bbdd4155ffbad4b125116e51df7ef81d3d6aef43156e028e01"));
var adminOverviewOptions = queryOptions({
	queryKey: ["admin", "overview"],
	queryFn: () => getAdminOverview(),
	staleTime: 0,
	retry: false
});
var adminOrdersOptions = queryOptions({
	queryKey: ["admin", "orders"],
	queryFn: () => getAdminOrders(),
	staleTime: 0,
	retry: false
});
var pendingAdminOrdersOptions = queryOptions({
	queryKey: ["admin", "pending-orders"],
	queryFn: () => getPendingAdminOrders(),
	staleTime: 0,
	retry: false
});
//#endregion
export { findAdminSection as a, adminSections as i, adminOrdersOptions as n, isAdminPath as o, adminOverviewOptions as r, pendingAdminOrdersOptions as s, adminMeta as t };
