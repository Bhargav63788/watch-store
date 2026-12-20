import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DRiDx_8F.mjs";
import { t as checkoutOrderSchema } from "./order-input-BF0JMx6L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demo-orders-COHJjAqL.js
var placeCustomerOrder = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const parsed = checkoutOrderSchema.safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check your order details and try again.");
	return parsed.data;
}).handler(createSsrRpc("3e52bad17bce8b895154b41183e3ca1ca6e12d9ea2d821c70d23d7262502a760"));
var getAdminOrders = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("f3dbc298d2ef40b01c9507db8c8018235b2ae684f7c0ef834eeca1906c03ac67"));
var getPendingAdminOrders = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("486dc6599f097dd089a036676de7de17b6b1756d17e92f133e65ffc484fa1be0"));
//#endregion
export { getPendingAdminOrders as n, placeCustomerOrder as r, getAdminOrders as t };
