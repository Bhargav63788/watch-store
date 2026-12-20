import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as updateMyProfile } from "./auth.functions-DQxAMCHf.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as accountQueryOptions, t as Route } from "./account-DBAxGfaq.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { S as Heart, l as ShieldCheck, r as User, s as ShoppingBag, v as LogOut } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-CWkwPPEM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticatedAccountPage, {});
}
function AuthenticatedAccountPage() {
	const { data: account } = useSuspenseQuery(accountQueryOptions);
	const { queryClient } = Route.useRouteContext();
	const navigate = useNavigate();
	const [fullName, setFullName] = import_react.useState(account.profile?.full_name ?? "");
	const [saving, setSaving] = import_react.useState(false);
	const [saveError, setSaveError] = import_react.useState("");
	const [saved, setSaved] = import_react.useState(false);
	async function saveProfile(event) {
		event.preventDefault();
		setSaving(true);
		setSaveError("");
		setSaved(false);
		try {
			const profile = await updateMyProfile({ data: { fullName } });
			queryClient.setQueryData(["my-account"], (current) => current ? {
				...current,
				profile
			} : current);
			setFullName(profile.full_name);
			setSaved(true);
		} catch (error) {
			setSaveError(error instanceof Error ? error.message : "Your name could not be saved.");
		} finally {
			setSaving(false);
		}
	}
	async function handleSignOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		await navigate({
			to: "/auth",
			search: { redirect: "/account" },
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-3xl px-4 py-8 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.18em] text-gold",
					children: "Customer account"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-bold text-primary sm:text-4xl",
					children: "My Account"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "outline",
					onClick: () => void handleSignOut(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), " Sign Out"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-5 sm:grid-cols-[1fr_240px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (event) => void saveProfile(event),
					className: "rounded-lg border border-border bg-card p-5 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-sans text-base font-bold text-primary",
								children: "Profile details"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Saved to your secure customer account."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "profile-name",
								children: "Full name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "profile-name",
								value: fullName,
								onChange: (event) => setFullName(event.target.value),
								autoComplete: "name",
								maxLength: 80,
								required: true,
								className: "mt-2"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 space-y-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-medium text-muted-foreground",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-0.5 break-words text-foreground",
								children: account.email ?? "Not provided"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-medium text-muted-foreground",
								children: "Mobile"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-0.5 text-foreground",
								children: account.profile?.phone ?? "Not provided"
							})] })]
						}),
						saveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-4 text-xs text-destructive",
							children: saveError
						}),
						saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "mt-4 text-xs font-medium text-primary",
							children: "Your name has been saved."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: saving || fullName.trim().length < 2,
							className: "mt-5",
							children: saving ? "Saving…" : "Save Name"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/wishlist",
							className: "flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm font-semibold text-primary hover:bg-secondary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-5 w-5" }), " My Wishlist"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/cart",
							className: "flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm font-semibold text-primary hover:bg-secondary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), " My Cart"]
						}),
						account.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin",
							className: "flex items-center gap-3 rounded-lg border border-gold bg-accent p-4 text-sm font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }), " Open Admin"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 rounded-lg border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-muted-foreground",
				children: "Order history will appear here after the real catalogue and payment checkout are connected."
			})
		]
	});
}
//#endregion
export { AccountPage as component };
