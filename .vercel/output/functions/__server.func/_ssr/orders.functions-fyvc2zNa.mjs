import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as checkoutOrderSchema } from "./order-input-BF0JMx6L.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders.functions-fyvc2zNa.js
var placeCustomerOrder_createServerFn_handler = createServerRpc({
	id: "3e52bad17bce8b895154b41183e3ca1ca6e12d9ea2d821c70d23d7262502a760",
	name: "placeCustomerOrder",
	filename: "src/lib/orders.functions.ts"
}, (opts) => placeCustomerOrder.__executeServer(opts));
var placeCustomerOrder = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const parsed = checkoutOrderSchema.safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check your order details and try again.");
	return parsed.data;
}).handler(placeCustomerOrder_createServerFn_handler, async ({ data, context }) => {
	const { data: result, error } = await context.supabase.rpc("place_customer_order", {
		_items: data.items.map(({ productId, quantity }) => ({
			product_id: productId,
			quantity
		})),
		_customer_name: data.customerName,
		_customer_email: data.customerEmail,
		_customer_phone: data.customerPhone,
		_address_line1: data.addressLine1,
		_address_line2: data.addressLine2,
		_city: data.city,
		_state: data.state,
		_postal_code: data.postalCode,
		_delivery_notes: data.deliveryNotes
	});
	if (error) throw new Error(error.message);
	const order = result[0];
	if (!order) throw new Error("The order could not be saved. Please try again.");
	return order;
});
var getAdminOrders_createServerFn_handler = createServerRpc({
	id: "f3dbc298d2ef40b01c9507db8c8018235b2ae684f7c0ef834eeca1906c03ac67",
	name: "getAdminOrders",
	filename: "src/lib/orders.functions.ts"
}, (opts) => getAdminOrders.__executeServer(opts));
var getAdminOrders = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(getAdminOrders_createServerFn_handler, async ({ context }) => {
	const { requireAdmin } = await import("./admin-access.server-DKCdIlE_.mjs");
	await requireAdmin(context.supabase, context.userId);
	const { data: orders, error: ordersError } = await context.supabase.from("orders").select("id, order_number, user_id, customer_name, customer_email, customer_phone, address_line1, address_line2, city, state, postal_code, delivery_notes, mrp_total, savings_total, subtotal, status, payment_status, created_at").order("created_at", { ascending: false }).limit(100);
	if (ordersError) throw new Error("Customer orders could not be loaded. Please try again.");
	if (!orders.length) return [];
	const { data: items, error: itemsError } = await context.supabase.from("order_items").select("id, order_id, sku_snapshot, product_name_snapshot, quantity, unit_price, mrp").in("order_id", orders.map((order) => order.id));
	if (itemsError) throw new Error("Order items could not be loaded. Please try again.");
	return orders.map((order) => ({
		...order,
		items: (items ?? []).filter((item) => item.order_id === order.id)
	}));
});
var getPendingAdminOrders_createServerFn_handler = createServerRpc({
	id: "486dc6599f097dd089a036676de7de17b6b1756d17e92f133e65ffc484fa1be0",
	name: "getPendingAdminOrders",
	filename: "src/lib/orders.functions.ts"
}, (opts) => getPendingAdminOrders.__executeServer(opts));
var getPendingAdminOrders = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(getPendingAdminOrders_createServerFn_handler, async ({ context }) => {
	const { requireAdmin } = await import("./admin-access.server-DKCdIlE_.mjs");
	await requireAdmin(context.supabase, context.userId);
	const { data, error } = await context.supabase.from("orders").select("id, order_number").eq("status", "pending_review").order("created_at", { ascending: false }).limit(100);
	if (error) throw new Error("Order notifications could not be loaded. Please try again.");
	return data ?? [];
});
//#endregion
export { getAdminOrders_createServerFn_handler, getPendingAdminOrders_createServerFn_handler, placeCustomerOrder_createServerFn_handler };
