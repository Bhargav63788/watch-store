import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.functions-CtZUjoi0.js
var getAdminOverview_createServerFn_handler = createServerRpc({
	id: "98193c088815d6bbdd4155ffbad4b125116e51df7ef81d3d6aef43156e028e01",
	name: "getAdminOverview",
	filename: "src/lib/admin.functions.ts"
}, (opts) => getAdminOverview.__executeServer(opts));
var getAdminOverview = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(getAdminOverview_createServerFn_handler, async ({ context }) => {
	const { requireAdmin } = await import("./admin-access.server-DKCdIlE_.mjs");
	const user = await requireAdmin(context.supabase, context.userId);
	const [products, customers, owner] = await Promise.all([
		context.supabase.from("products").select("id, sku, name, selling_price, stock_quantity, is_active, is_sample").order("name"),
		context.supabase.from("profiles").select("id, full_name, phone, created_at").order("created_at", { ascending: false }),
		context.supabase.rpc("has_role", {
			_user_id: context.userId,
			_role: "owner"
		})
	]);
	if (products.error || customers.error || owner.error) throw new Error("Store records could not be loaded. Please try again.");
	return {
		email: user.email ?? "Administrator",
		isOwner: owner.data === true,
		products: products.data ?? [],
		customers: customers.data ?? []
	};
});
//#endregion
export { getAdminOverview_createServerFn_handler };
