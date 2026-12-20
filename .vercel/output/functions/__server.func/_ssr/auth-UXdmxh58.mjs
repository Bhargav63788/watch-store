import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { O as CircleCheck, T as EyeOff, _ as Mail, l as ShieldCheck, w as Eye, y as LockKeyhole } from "../_libs/lucide-react.mjs";
import { t as Route } from "./auth-BU_WDSO8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-UXdmxh58.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CustomerAuthPage() {
	const { redirect: redirectPath } = Route.useSearch();
	const navigate = useNavigate();
	const [mode, setMode] = import_react.useState("sign-in");
	const [email, setEmail] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [confirmPassword, setConfirmPassword] = import_react.useState("");
	const [showPassword, setShowPassword] = import_react.useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = import_react.useState(false);
	const [pending, setPending] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const [success, setSuccess] = import_react.useState("");
	import_react.useEffect(() => {
		let active = true;
		supabase.auth.getUser().then(({ data }) => {
			if (active && data.user) navigate({
				to: redirectPath,
				replace: true
			});
		});
		return () => {
			active = false;
		};
	}, [navigate, redirectPath]);
	async function submitEmailPassword(event) {
		event.preventDefault();
		setError("");
		setSuccess("");
		if (mode === "sign-up" && password !== confirmPassword) {
			setError("Passwords do not match.");
			return;
		}
		setPending(true);
		const normalizedEmail = email.trim().toLowerCase();
		try {
			if (mode === "sign-up") {
				const { data, error: signUpError } = await supabase.auth.signUp({
					email: normalizedEmail,
					password,
					options: { emailRedirectTo: `${window.location.origin}/auth?redirect=${encodeURIComponent(redirectPath)}` }
				});
				if (signUpError) {
					setError(signUpError.message);
					return;
				}
				if (data.session) {
					const { error: signOutError } = await supabase.auth.signOut();
					if (signOutError) {
						setError("Your account was created, but sign-in could not be reset. Please sign out and try again.");
						return;
					}
				}
				setPassword("");
				setConfirmPassword("");
				setMode("sign-in");
				setSuccess(data.session ? "Your account has been created. Please sign in." : "Account created. Check your email to confirm your address, then sign in.");
				return;
			}
			const { error: signInError } = await supabase.auth.signInWithPassword({
				email: normalizedEmail,
				password
			});
			if (signInError) {
				setError(signInError.message);
				return;
			}
			setPassword("");
			await navigate({
				to: redirectPath,
				replace: true
			});
		} catch {
			setError(mode === "sign-up" ? "Your account could not be created. Please try again." : "Sign-in could not be completed. Check your details and try again.");
		} finally {
			setPending(false);
		}
	}
	function changeMode(nextMode) {
		setMode(nextMode);
		setError("");
		setSuccess("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-10 sm:px-6 sm:py-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg md:min-h-[560px] md:grid-cols-[0.9fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "relative hidden flex-col justify-between overflow-hidden bg-primary p-9 text-primary-foreground md:flex lg:p-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -right-12 -top-8 h-48 w-48 rounded-full border border-white/10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold",
								children: "GAJANANA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 font-serif text-4xl font-semibold leading-tight lg:text-5xl",
								children: "A better way to shop."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-sm text-sm leading-6 text-primary-foreground/75",
								children: "Sign in to keep your account details and shopping experience together."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "relative space-y-4 text-sm text-primary-foreground/85",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-gold" }), "Your details in one secure place"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-gold" }), "Easy access to your cart and wishlist"]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-center p-6 sm:p-10 lg:p-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary md:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-[0.18em] text-gold",
							children: "Customer account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-3xl font-semibold text-primary",
							children: mode === "sign-in" ? "Welcome back" : "Create your account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: mode === "sign-in" ? "Sign in with your email and password to continue." : "Enter your email and choose a password to get started."
						}),
						false,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (event) => void submitEmailPassword(event),
							className: "mt-7 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "customer-email",
									children: "Email address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "customer-email",
										type: "email",
										autoComplete: "email",
										required: true,
										value: email,
										onChange: (event) => setEmail(event.target.value),
										placeholder: "you@example.com",
										className: "h-11 pl-9"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "customer-password",
										children: "Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative mt-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "customer-password",
												type: showPassword ? "text" : "password",
												autoComplete: mode === "sign-up" ? "new-password" : "current-password",
												minLength: mode === "sign-up" ? 8 : void 0,
												required: true,
												value: password,
												onChange: (event) => setPassword(event.target.value),
												placeholder: mode === "sign-up" ? "At least 8 characters" : "Enter your password",
												className: "h-11 pl-9 pr-10"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": showPassword ? "Hide password" : "Show password",
												onClick: () => setShowPassword((visible) => !visible),
												className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground transition-colors hover:text-primary",
												children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
											})
										]
									}),
									mode === "sign-up" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-muted-foreground",
										children: "Use at least 8 characters for your password."
									})
								] }),
								mode === "sign-up" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "customer-confirm-password",
									children: "Confirm password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "customer-confirm-password",
											type: showConfirmPassword ? "text" : "password",
											autoComplete: "new-password",
											minLength: 8,
											required: true,
											value: confirmPassword,
											onChange: (event) => setConfirmPassword(event.target.value),
											placeholder: "Re-enter your password",
											className: "h-11 pl-9 pr-10"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": showConfirmPassword ? "Hide confirm password" : "Show confirm password",
											onClick: () => setShowConfirmPassword((visible) => !visible),
											className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground transition-colors hover:text-primary",
											children: showConfirmPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
										})
									]
								})] }),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
									children: error
								}),
								success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "status",
									className: "rounded-md border border-primary/20 bg-accent p-3 text-sm leading-relaxed text-primary",
									children: success
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: pending,
									className: "h-11 w-full",
									children: pending ? mode === "sign-up" ? "Creating account…" : "Signing in…" : mode === "sign-up" ? "Create account" : "Sign in"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-center text-sm text-muted-foreground",
							children: [
								mode === "sign-in" ? "New to GAJANANA?" : "Already have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: pending,
									onClick: () => changeMode(mode === "sign-in" ? "sign-up" : "sign-in"),
									className: "font-semibold text-primary hover:underline disabled:opacity-60",
									children: mode === "sign-in" ? "Register" : "Sign in"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-center text-sm text-muted-foreground",
							children: [
								"Administrator?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/admin/login",
									search: { redirect: "/admin/dashboard" },
									className: "font-semibold text-primary hover:underline",
									children: "Admin login"
								})
							]
						})
					]
				})
			})]
		})
	});
}
//#endregion
export { CustomerAuthPage as component };
