import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DRiDx_8F.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-DQxAMCHf.js
var getMyAccount = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("be0887b15df7179b8095ae56f99f2b81a829e2e8a3f0dc1f9030218132cd29b8"));
var getAdminStatus = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("1ae6efc48c73c0dfd9aa1ca0a80665155747a4c7114bfc0806c3d42171bc004c"));
var updateMyProfile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const fullName = input.fullName.trim();
	if (fullName.length < 2 || fullName.length > 80) throw new Error("Enter a name between 2 and 80 characters.");
	return { fullName };
}).handler(createSsrRpc("1644193ea36ea87a53f7462271474b19ac3762d0977b0ccee9dc35c43c5997c4"));
//#endregion
export { getMyAccount as n, updateMyProfile as r, getAdminStatus as t };
