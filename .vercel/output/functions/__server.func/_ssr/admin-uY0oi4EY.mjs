import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { S as useRouter, b as Link, g as Outlet, p as useRouterState, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { D as CreditCard, b as LayoutDashboard, f as Percent, h as Menu, i as Truck, j as Boxes, k as ChartColumn, l as ShieldCheck, n as Users, p as Package, s as ShoppingBag, t as X, v as LogOut } from "../_libs/lucide-react.mjs";
import { t as BrandLogo } from "./BrandLogo-Sx-qBPTK.mjs";
import { i as adminSections, s as pendingAdminOrdersOptions } from "./admin-query-Ca_rSjgA.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-uY0oi4EY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var icons = {
	products: Package,
	orders: ShoppingBag,
	customers: Users,
	payments: CreditCard,
	inventory: Boxes,
	delivery: Truck,
	offers: Percent,
	reports: ChartColumn
};
function AdminShell({ children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();
	const router = useRouter();
	const queryClient = useQueryClient();
	const pendingOrdersQuery = useQuery({
		...pendingAdminOrdersOptions,
		refetchInterval: 2e4
	});
	const visibleSections = adminSections;
	const knownOrderIds = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!pendingOrdersQuery.isSuccess) return;
		const currentIds = new Set(pendingOrdersQuery.data.map((order) => order.id));
		if (knownOrderIds.current) {
			for (const order of pendingOrdersQuery.data) if (!knownOrderIds.current.has(order.id)) toast.info("New customer order", {
				description: `${order.order_number} is waiting for review.`,
				action: {
					label: "View orders",
					onClick: () => void navigate({
						to: "/admin/$section",
						params: { section: "orders" }
					})
				}
			});
		}
		knownOrderIds.current = currentIds;
	}, [
		navigate,
		pendingOrdersQuery.data,
		pendingOrdersQuery.isSuccess
	]);
	async function signOut() {
		setSigningOut(true);
		setError("");
		try {
			await queryClient.cancelQueries();
			queryClient.clear();
			{
				const { error: signOutError } = await supabase.auth.signOut();
				if (signOutError) throw signOutError;
			}
			await navigate({
				to: "/admin/login",
				search: { redirect: "/admin/dashboard" },
				replace: true
			});
			await router.invalidate();
		} catch {
			setError("Sign-out failed. Please try again.");
		} finally {
			setSigningOut(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-surface-subtle text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex h-20 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-7",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					title: open ? "Close menu" : "Open menu",
					"aria-label": open ? "Close menu" : "Open menu",
					onClick: () => setOpen(!open),
					className: "lg:hidden",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { compact: true })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 text-xs font-semibold text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden sm:inline",
					children: "Administration"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-[calc(100vh-5rem)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `${open ? "flex" : "hidden"} fixed inset-y-20 left-0 z-40 w-64 flex-col border-r border-border bg-card p-4 lg:static lg:flex lg:shrink-0`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 pb-4 pt-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground",
						children: "Store workspace"
					}),
					false,
					pendingOrdersQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "px-3 pb-3 text-xs text-muted-foreground",
						children: "Order notifications are unavailable."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Admin navigation",
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: pathname === "/admin/dashboard" ? "default" : "ghost",
							className: "h-11 w-full justify-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/dashboard",
								onClick: () => setOpen(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {}), "Dashboard"]
							})
						}), visibleSections.map((section) => {
							const Icon = icons[section.slug];
							const pendingCount = section.slug === "orders" ? pendingOrdersQuery.data?.length ?? 0 : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: pathname === `/admin/${section.slug}` ? "default" : "ghost",
								className: "h-11 w-full justify-start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/admin/$section",
									params: { section: section.slug },
									onClick: () => setOpen(false),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
										section.title,
										pendingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-label": `${pendingCount} pending orders`,
											className: "ml-auto rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-gold-foreground",
											children: pendingCount > 99 ? "99+" : pendingCount
										})
									]
								})
							}, section.slug);
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto border-t border-border pt-5",
						children: [
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "mb-3 text-xs text-destructive",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								disabled: signingOut,
								className: "w-full justify-start",
								onClick: () => void signOut(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), signingOut ? "Signing out…" : "Sign out"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 px-3 text-[10px] text-muted-foreground",
								children: "GAJANANA · Gajanana Group"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-w-0 flex-1 px-4 py-7 sm:px-8 sm:py-9 lg:px-10",
				children
			})]
		})]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
//#endregion
export { SplitComponent as component };
