//#region node_modules/.nitro/vite/services/ssr/assets/admin-access.server-DKCdIlE_.js
async function requireAdmin(client, userId) {
	const { data: auth, error: authError } = await client.auth.getUser();
	if (authError || !auth.user || auth.user.id !== userId) throw new Error("Unauthorized");
	if (!auth.user.email || !auth.user.email_confirmed_at) throw new Error("Confirm your administrator email before continuing.");
	const { data, error } = await client.rpc("has_role", {
		_user_id: userId,
		_role: "admin"
	});
	if (error) throw new Error("Unable to verify administrator access. Please try again.");
	if (data !== true) throw new Error("Administrator approval is required.");
	return auth.user;
}
//#endregion
export { requireAdmin };
