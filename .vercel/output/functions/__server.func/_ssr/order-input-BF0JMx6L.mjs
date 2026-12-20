import { i as string, n as number, r as object, t as array } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/order-input-BF0JMx6L.js
var checkoutOrderSchema = object({
	customerName: string().trim().min(2, "Enter your full name.").max(80),
	customerEmail: string().trim().email("Enter a valid email address.").max(254),
	customerPhone: string().trim().transform((phone) => phone.replace(/[\s-]/g, "")).pipe(string().regex(/^(?:\+?91)?[6-9]\d{9}$/, "Enter a valid Indian mobile number.")),
	addressLine1: string().trim().min(5, "Enter your street address.").max(200),
	addressLine2: string().trim().max(200),
	city: string().trim().min(2).max(80),
	state: string().trim().min(2).max(80),
	postalCode: string().trim().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code."),
	deliveryNotes: string().trim().max(500),
	items: array(object({
		productId: string().uuid(),
		quantity: number().int().min(1)
	})).min(1).max(30)
});
//#endregion
export { checkoutOrderSchema as t };
