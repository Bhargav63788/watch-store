import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { y as LockKeyhole } from "../_libs/lucide-react.mjs";
import { t as Route } from "./reset-password-BvFd-ISm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-W99_3jlm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PasswordSetupPage() {
	const navigate = useNavigate();
	const { queryClient } = Route.useRouteContext();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [checking, setChecking] = (0, import_react.useState)(true);
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmation, setConfirmation] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let active = true;
		const type = new URLSearchParams(window.location.hash.slice(1)).get("type");
		supabase.auth.getUser().then(({ data, error: authError }) => {
			if (!active) return;
			const [userId, expires] = sessionStorage.getItem("gajanana-password-setup")?.split("|") ?? [];
			const fromEmail = type === "recovery" || type === "invite" || userId === data.user?.id && Number(expires) > Date.now();
			if (authError || !data.user || !fromEmail) setError("This password link is invalid or expired. Request a new link from Admin Sign In.");
			else setReady(true);
			setChecking(false);
		}).catch(() => {
			if (active) {
				setChecking(false);
				setError("Your password link could not be verified. Please try again.");
			}
		});
		return () => {
			active = false;
		};
	}, []);
	async function submit(event) {
		event.preventDefault();
		setError("");
		if (!ready) return;
		if (password !== confirmation) {
			setError("The passwords do not match.");
			return;
		}
		setPending(true);
		try {
			const { error: updateError } = await supabase.auth.updateUser({ password });
			if (updateError) {
				setError(updateError.message);
				return;
			}
			setPassword("");
			setConfirmation("");
			sessionStorage.removeItem("gajanana-password-setup");
			await queryClient.cancelQueries();
			queryClient.clear();
			const { error: signOutError } = await supabase.auth.signOut();
			if (signOutError) throw signOutError;
			await navigate({
				to: "/admin/login",
				search: { redirect: "/admin/dashboard" },
				replace: true
			});
		} catch {
			setError("Password setup could not finish. Please return to Admin Sign In and try your new password.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-md px-4 py-12 sm:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "h-8 w-8 text-primary" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-5 text-3xl font-bold text-primary",
				children: "Set your password"
			}),
			checking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-sm text-muted-foreground",
				role: "status",
				children: "Checking your email link…"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-5",
				onSubmit: (event) => void submit(event),
				children: [
					ready && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "new-password",
						children: "New password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "new-password",
						type: "password",
						autoComplete: "new-password",
						required: true,
						minLength: 8,
						value: password,
						onChange: (event) => setPassword(event.target.value),
						className: "mt-2"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "confirm-password",
						children: "Confirm password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "confirm-password",
						type: "password",
						autoComplete: "new-password",
						required: true,
						minLength: 8,
						value: confirmation,
						onChange: (event) => setConfirmation(event.target.value),
						className: "mt-2"
					})] })] }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: error
					}),
					ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: pending,
						className: "h-11 w-full",
						children: pending ? "Saving…" : "Save password"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => void navigate({
							to: "/admin/login",
							search: { redirect: "/admin/dashboard" }
						}),
						children: "Admin Sign In"
					})
				]
			})
		]
	});
}
//#endregion
export { PasswordSetupPage as component };
