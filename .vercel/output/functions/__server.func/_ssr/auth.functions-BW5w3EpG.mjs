import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dcy-eaQM.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-BW5w3EpG.js
var getMyAccount_createServerFn_handler = createServerRpc({
	id: "be0887b15df7179b8095ae56f99f2b81a829e2e8a3f0dc1f9030218132cd29b8",
	name: "getMyAccount",
	filename: "src/lib/auth.functions.ts"
}, (opts) => getMyAccount.__executeServer(opts));
var getMyAccount = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(getMyAccount_createServerFn_handler, async ({ context }) => {
	const [profileResult, adminResult] = await Promise.all([context.supabase.from("profiles").select("id, full_name, phone, updated_at").eq("id", context.userId).maybeSingle(), context.supabase.rpc("has_role", {
		_user_id: context.userId,
		_role: "admin"
	})]);
	if (profileResult.error) throw new Error(profileResult.error.message);
	if (adminResult.error) throw new Error(adminResult.error.message);
	const claimEmail = context.claims["email"];
	return {
		profile: profileResult.data,
		email: typeof claimEmail === "string" ? claimEmail : null,
		isAdmin: adminResult.data === true
	};
});
var getAdminStatus_createServerFn_handler = createServerRpc({
	id: "1ae6efc48c73c0dfd9aa1ca0a80665155747a4c7114bfc0806c3d42171bc004c",
	name: "getAdminStatus",
	filename: "src/lib/auth.functions.ts"
}, (opts) => getAdminStatus.__executeServer(opts));
var getAdminStatus = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(getAdminStatus_createServerFn_handler, async ({ context }) => {
	const { data: user, error: authError } = await context.supabase.auth.getUser();
	if (authError || !user.user || user.user.id !== context.userId) throw new Error("Unauthorized");
	if (!user.user.email || !user.user.email_confirmed_at) return { isAdmin: false };
	const { data, error } = await context.supabase.rpc("has_role", {
		_user_id: context.userId,
		_role: "admin"
	});
	if (error) throw new Error(error.message);
	return { isAdmin: data === true };
});
var updateMyProfile_createServerFn_handler = createServerRpc({
	id: "1644193ea36ea87a53f7462271474b19ac3762d0977b0ccee9dc35c43c5997c4",
	name: "updateMyProfile",
	filename: "src/lib/auth.functions.ts"
}, (opts) => updateMyProfile.__executeServer(opts));
var updateMyProfile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const fullName = input.fullName.trim();
	if (fullName.length < 2 || fullName.length > 80) throw new Error("Enter a name between 2 and 80 characters.");
	return { fullName };
}).handler(updateMyProfile_createServerFn_handler, async ({ data, context }) => {
	const { data: profile, error } = await context.supabase.from("profiles").update({
		full_name: data.fullName,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", context.userId).select("id, full_name, phone, updated_at").single();
	if (error) throw new Error(error.message);
	return profile;
});
//#endregion
export { getAdminStatus_createServerFn_handler, getMyAccount_createServerFn_handler, updateMyProfile_createServerFn_handler };
