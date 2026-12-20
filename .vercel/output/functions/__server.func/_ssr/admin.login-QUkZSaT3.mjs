import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getAdminStatus } from "./auth.functions-DQxAMCHf.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { P as ArrowLeft, T as EyeOff, l as ShieldCheck, w as Eye, y as LockKeyhole } from "../_libs/lucide-react.mjs";
import { t as BrandLogo } from "./BrandLogo-Sx-qBPTK.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Route } from "./admin.login-BrgR3SsV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-QUkZSaT3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminLoginPage() {
	const checkAdmin = useServerFn(getAdminStatus);
	const { queryClient } = Route.useRouteContext();
	const navigate = useNavigate();
	const [email, setEmail] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const [showPassword, setShowPassword] = import_react.useState(false);
	const [recoverySent, setRecoverySent] = import_react.useState(false);
	const isLocalDemo = false;
	async function sendPasswordLink() {
		setError("");
		setRecoverySent(false);
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setError("Enter your approved admin email first.");
			return;
		}
		setPending(true);
		try {
			const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
			if (resetError) throw resetError;
			setRecoverySent(true);
		} catch {
			setError("The password email could not be sent. Please wait and try again.");
		} finally {
			setPending(false);
		}
	}
	import_react.useEffect(() => {
		let active = true;
		supabase.auth.getUser().then(async ({ data }) => {
			if (!active || !data.user) return;
			const status = await checkAdmin();
			if (active && status.isAdmin) navigate({
				to: "/admin/dashboard",
				replace: true
			});
			else if (active) setError("This account is not an approved administrator. Sign in with your approved admin email.");
		}).catch(() => {
			if (active) setError("Your administrator access could not be verified. Please sign in again.");
		});
		return () => {
			active = false;
		};
	}, [
		navigate,
		checkAdmin,
		isLocalDemo
	]);
	async function handleSubmit(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			const { error: signInError } = await supabase.auth.signInWithPassword({
				email: email.trim(),
				password
			});
			if (signInError) {
				setError(signInError.status === 429 ? "Too many attempts. Please wait before trying again." : "Sign-in failed. Check your approved admin email and password. Your account must also be confirmed.");
				return;
			}
			const { isAdmin } = await checkAdmin();
			if (!isAdmin) {
				await queryClient.cancelQueries();
				queryClient.clear();
				await supabase.auth.signOut();
				setError("Administrator approval is required. This account cannot access the admin area.");
				return;
			}
			setPassword("");
			await navigate({
				to: "/admin/dashboard",
				replace: true
			});
		} catch {
			setError("Administrator access could not be verified. Please try again.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-surface-subtle",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-4 border-b border-border bg-card px-5 py-5 sm:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Back to Home"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex flex-1 items-center justify-center px-4 py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "w-full max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-7 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground",
								children: "Gajanana Group"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 text-4xl font-bold text-primary",
								children: "Admin Portal"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "h-5 w-5" })
								}),
								isLocalDemo,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold",
									children: "Restricted access"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-sans text-2xl font-bold text-primary",
									children: "Sign in to your workspace"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "Only approved GAJANANA administrator accounts can continue."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (event) => void handleSubmit(event),
									className: "mt-6 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "admin-email",
											children: "Admin email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "admin-email",
											type: "email",
											autoComplete: "username",
											required: true,
											value: email,
											onChange: (event) => setEmail(event.target.value),
											placeholder: "Your approved email address",
											className: "mt-2"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "admin-password",
											children: "Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "admin-password",
												type: showPassword ? "text" : "password",
												autoComplete: "current-password",
												required: true,
												value: password,
												onChange: (event) => setPassword(event.target.value),
												placeholder: void 0,
												className: "pr-12"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "icon",
												title: showPassword ? "Hide password" : "Show password",
												"aria-label": showPassword ? "Hide password" : "Show password",
												onClick: () => setShowPassword(!showPassword),
												className: "absolute right-1 top-0.5",
												children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
											})]
										})] }),
										error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											role: "alert",
											className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
											children: error
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											disabled: pending,
											className: "h-11 w-full",
											children: pending ? "Signing in…" : "Sign In to Admin"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "link",
											disabled: pending,
											className: "w-full",
											onClick: () => void sendPasswordLink(),
											children: "Set or reset password"
										}),
										recoverySent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											role: "status",
											className: "text-sm text-muted-foreground",
											children: "If this email has an account, a secure password link has been sent. Check your inbox and spam folder."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-xs leading-relaxed text-muted-foreground",
									children: "There is no public admin registration. The store owner must create and approve the account first."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), "Owner-approved access only"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "px-4 pb-6 text-center text-xs text-muted-foreground",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Gajanana Group"
				]
			})
		]
	});
}
//#endregion
export { AdminLoginPage as component };
