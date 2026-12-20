import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, qt as redirect, v as createFileRoute, x as useNavigate, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getAdminStatus } from "./auth.functions-DQxAMCHf.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Route$10 } from "./account-DBAxGfaq.mjs";
import { C as Grid2x2, S as Heart, r as User, s as ShoppingBag, u as Search, x as House } from "../_libs/lucide-react.mjs";
import { t as BrandLogo } from "./BrandLogo-Sx-qBPTK.mjs";
import { o as isAdminPath, r as adminOverviewOptions, t as adminMeta } from "./admin-query-Ca_rSjgA.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$11 } from "./admin._section-DRafqqgH.mjs";
import { t as Route$12 } from "./admin.login-BrgR3SsV.mjs";
import { t as Route$13 } from "./auth-BU_WDSO8.mjs";
import { t as Route$14 } from "./brand._brand-C8VNlA22.mjs";
import { n as useStoreState, t as StoreStateProvider } from "./store-state-CZeKc9bL.mjs";
import { t as Route$15 } from "./c._category-pqGbbZIv.mjs";
import { t as directoryQueryOptions } from "./categories-CKTmlZ0A.mjs";
import { t as Route$16 } from "./p._slug-OrcUM2lI.mjs";
import { t as Route$17 } from "./reset-password-BvFd-ISm.mjs";
import { t as homeQueryOptions } from "./routes-BmwlvL0D.mjs";
import { t as Route$18 } from "./search-CBhaiNV9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DGLApeC5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CAAnz4FT.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var gajanana_ganesha_mark_light_png_asset_default = {
	version: 1,
	asset_id: "7aa4bb47-043a-44d0-96c3-25135adfdf8d",
	project_id: "3413d0be-f57b-419e-9895-43451e58e946",
	url: "/__l5e/assets-v1/7aa4bb47-043a-44d0-96c3-25135adfdf8d/gajanana-ganesha-mark-light.png",
	r2_key: "a/v1/3413d0be-f57b-419e-9895-43451e58e946/7aa4bb47-043a-44d0-96c3-25135adfdf8d/gajanana-ganesha-mark-light.png",
	original_filename: "gajanana-ganesha-mark-light.png",
	size: 52606,
	content_type: "image/png",
	created_at: "2026-12-05T05:30:30Z"
};
var NAV_CATEGORIES = [
	{
		slug: "watches",
		label: "Watches"
	},
	{
		slug: "sunglasses",
		label: "Sunglasses"
	},
	{
		slug: "home-kitchen",
		label: "Home & Kitchen"
	},
	{
		slug: "bags-travel",
		label: "Bags & Travel"
	}
];
function StorefrontShell({ children }) {
	const { cartCount, wishlistCount } = useStoreState();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [query, setQuery] = import_react.useState("");
	function handleSearch(e) {
		e.preventDefault();
		const trimmed = query.trim();
		navigate({
			to: "/search",
			search: trimmed ? { q: trimmed } : {}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								"aria-label": "GAJANANA Home",
								className: "shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
								onSubmit: handleSearch,
								className: "hidden max-w-md flex-1 md:flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										value: query,
										onChange: (e) => setQuery(e.target.value),
										placeholder: "Search watches, sunglasses, Prestige, Wildcraft...",
										className: "w-full rounded-md border border-input bg-surface-subtle py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 sm:gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/account",
									"aria-label": "My Account",
									className: "flex h-10 w-10 items-center justify-center rounded-md text-primary hover:bg-secondary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/cart",
									"aria-label": "Shopping Cart",
									className: "relative flex h-10 w-10 items-center justify-center rounded-md text-primary hover:bg-secondary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground",
										children: cartCount
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 pb-3 md:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSearch,
							className: "relative w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search Titan, Fossil, Prestige, Wildcraft...",
								className: "w-full rounded-md border border-input bg-surface-subtle py-2.5 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Primary Categories",
						className: "hidden border-t border-border bg-primary text-primary-foreground md:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-7xl items-center gap-6 px-4 py-2.5 text-sm font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "transition-colors hover:text-gold",
									children: "Home"
								}),
								NAV_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/c/$category",
									params: { category: c.slug },
									className: "transition-colors hover:text-gold",
									children: c.label
								}, c.slug)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/categories",
									className: "transition-colors hover:text-gold",
									children: "All Brands"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 pb-20 md:pb-0",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-border bg-navy-deep pb-24 pt-10 text-primary-foreground md:pb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-sm:order-last",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: gajanana_ganesha_mark_light_png_asset_default.url,
									alt: "",
									width: 705,
									height: 338,
									loading: "lazy",
									className: "h-14 w-auto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 font-display text-2xl font-bold tracking-[0.14em] text-gold",
									children: "GAJANANA"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs uppercase tracking-[0.16em] text-primary-foreground/75",
									children: "A World of Trusted Brands"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-primary-foreground/75",
									children: "Own-inventory multi-brand store by Gajanana Group. Genuine products billed by Sri Gajanana Times, Sri Gajanana Enterprises, and Sri Gajanana Associates."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-sans text-xs font-semibold uppercase tracking-wider text-gold",
							children: "Categories"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2 text-sm text-primary-foreground/80",
							children: NAV_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/c/$category",
								params: { category: c.slug },
								className: "hover:text-gold",
								children: c.label
							}) }, c.slug))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-sans text-xs font-semibold uppercase tracking-wider text-gold",
							children: "Popular Brands"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/80",
							children: [
								["titan", "Titan"],
								["timex", "Timex"],
								["fossil", "Fossil"],
								["fastrack", "Fastrack"],
								["police", "Police"],
								["tommy-hilfiger", "Tommy Hilfiger"],
								["guess", "Guess"],
								["prestige", "Prestige"],
								["wildcraft", "Wildcraft"]
							].map(([slug, name]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/brand/$brand",
								params: { brand: slug },
								className: "hover:text-gold",
								children: name
							}) }, slug))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-sans text-xs font-semibold uppercase tracking-wider text-gold",
							children: "Delivery & Support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-primary-foreground/80",
							children: "Dedicated Bengaluru delivery by Gajanana Group for serviceable PIN codes. Online payments only (UPI, cards, net banking)."
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-8 max-w-7xl border-t border-primary-foreground/15 px-4 pt-6 text-xs text-primary-foreground/60",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Gajanana Group. All rights reserved."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Mobile Navigation",
				className: "fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 py-1.5",
					children: [
						{
							to: "/",
							label: "Home",
							icon: House,
							active: pathname === "/"
						},
						{
							to: "/categories",
							label: "Categories",
							icon: Grid2x2,
							active: pathname.startsWith("/c/") || pathname === "/categories" || pathname.startsWith("/brand/")
						},
						{
							to: "/wishlist",
							label: "Wishlist",
							icon: Heart,
							badge: wishlistCount,
							active: pathname === "/wishlist"
						},
						{
							to: "/account",
							label: "Account",
							icon: User,
							active: pathname === "/account"
						},
						{
							to: "/cart",
							label: "Cart",
							icon: ShoppingBag,
							badge: cartCount,
							active: pathname === "/cart"
						}
					].map((item) => {
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: `relative flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium ${item.active ? "text-primary" : "text-muted-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${item.active ? "stroke-[2.4]" : ""}` }), item.badge !== void 0 && item.badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-gold-foreground",
									children: item.badge
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
						}, item.to);
					})
				})
			})
		]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "GAJANANA – A World of Trusted Brands" },
			{
				name: "description",
				content: "Shop genuine watches, sunglasses, Prestige kitchenware, and Wildcraft travel bags from Gajanana Group."
			},
			{
				name: "author",
				content: "Gajanana Group"
			},
			{
				property: "og:title",
				content: "GAJANANA – A World of Trusted Brands"
			},
			{
				property: "og:description",
				content: "Shop genuine watches, sunglasses, Prestige kitchenware, and Wildcraft travel bags from Gajanana Group."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	const router = useRouter();
	const adminArea = useRouterState({ select: (state) => isAdminPath(state.location.pathname) });
	(0, import_react.useEffect)(() => {
		const emailLinkType = new URLSearchParams(window.location.hash.slice(1)).get("type");
		const { data } = supabase.auth.onAuthStateChange((event, session) => {
			if (session?.user && (event === "PASSWORD_RECOVERY" || (event === "SIGNED_IN" || event === "INITIAL_SESSION") && (emailLinkType === "invite" || emailLinkType === "recovery"))) sessionStorage.setItem("gajanana-password-setup", `${session.user.id}|${Date.now() + 9e5}`);
			if (event === "SIGNED_OUT") sessionStorage.removeItem("gajanana-password-setup");
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [queryClient, router]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreStateProvider, { children: [adminArea ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorefrontShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-center",
			richColors: true
		})] })
	});
}
var $$splitComponentImporter$8 = () => import("./routes-BjifjREm.mjs");
var $$splitNotFoundComponentImporter$1 = () => import("./routes-Dv51B-qt.mjs");
var $$splitErrorComponentImporter$1 = () => import("./routes-Dc7bXCB1.mjs");
var Route$8 = createFileRoute("/")({
	loader: ({ context }) => context.queryClient.ensureQueryData(homeQueryOptions),
	head: ({ loaderData }) => ({ meta: [
		{ title: "GAJANANA – A World of Trusted Brands" },
		{
			name: "description",
			content: "Discover genuine watches, sunglasses, Prestige kitchenware, and Wildcraft travel bags stocked directly by Gajanana Group."
		},
		{
			property: "og:title",
			content: "GAJANANA – A World of Trusted Brands"
		},
		{
			property: "og:description",
			content: "Shop watches, sunglasses, kitchen essentials and travel accessories from brands you trust."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:site_name",
			content: "GAJANANA"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "GAJANANA – A World of Trusted Brands"
		},
		{
			name: "twitter:description",
			content: "Shop watches, sunglasses, kitchen essentials and travel accessories from brands you trust."
		},
		...loaderData?.banners.find((banner) => banner.placement === "hero")?.image_url.startsWith("https://") ? [{
			property: "og:image",
			content: loaderData.banners.find((banner) => banner.placement === "hero")?.image_url ?? ""
		}, {
			name: "twitter:image",
			content: loaderData.banners.find((banner) => banner.placement === "hero")?.image_url ?? ""
		}] : []
	] }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./route-Di7iQBCH.mjs");
var Route$7 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async ({ location }) => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) {
			const isAdminPath = location.pathname.startsWith("/admin");
			throw redirect({
				to: isAdminPath ? "/admin/login" : "/auth",
				search: { redirect: location.href }
			});
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./cart-B_ylsqgB.mjs");
var Route$6 = createFileRoute("/cart")({
	head: () => ({ meta: [
		{ title: "Shopping Cart – GAJANANA" },
		{
			name: "description",
			content: "Review items in your GAJANANA shopping cart."
		},
		{
			property: "og:title",
			content: "Shopping Cart – GAJANANA"
		},
		{
			property: "og:description",
			content: "Review quantities, savings, and order subtotal."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./categories-BrDmhohX.mjs");
var $$splitNotFoundComponentImporter = () => import("./categories-BMHMqcYY.mjs");
var $$splitErrorComponentImporter = () => import("./categories-CuGLQ7CJ.mjs");
var Route$5 = createFileRoute("/categories")({
	loader: ({ context }) => context.queryClient.ensureQueryData(directoryQueryOptions),
	head: () => ({ meta: [
		{ title: "Categories & Brands – GAJANANA" },
		{
			name: "description",
			content: "Browse all shopping categories and trusted brands at GAJANANA."
		},
		{
			property: "og:title",
			content: "Categories & Brands – GAJANANA"
		},
		{
			property: "og:description",
			content: "Watches, sunglasses, Prestige kitchenware, and Wildcraft travel gear."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./unauthorized-D5L0-_Ze.mjs");
var Route$4 = createFileRoute("/unauthorized")({
	head: () => ({ meta: [
		{ title: "Access Denied – GAJANANA" },
		{
			name: "description",
			content: "This GAJANANA administration area requires an approved admin role."
		},
		{
			property: "og:title",
			content: "Access Denied – GAJANANA"
		},
		{
			property: "og:description",
			content: "Administrator permission is required for this page."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex, nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./wishlist-Q4eW2uWm.mjs");
var Route$3 = createFileRoute("/wishlist")({
	head: () => ({ meta: [
		{ title: "Wishlist – GAJANANA" },
		{
			name: "description",
			content: "Your saved products at GAJANANA."
		},
		{
			property: "og:title",
			content: "Wishlist – GAJANANA"
		},
		{
			property: "og:description",
			content: "View and move your saved products to cart."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin-uY0oi4EY.mjs");
var Route$2 = createFileRoute("/_authenticated/admin")({
	beforeLoad: async ({ location }) => {
		const { isAdmin } = await getAdminStatus();
		if (!isAdmin) throw redirect({
			to: "/admin/login",
			search: { redirect: "/admin/dashboard" }
		});
		if (location.pathname === "/admin" || location.pathname === "/admin/") throw redirect({
			to: "/admin/dashboard",
			replace: true
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./checkout-DvPT2TY-.mjs");
var Route$1 = createFileRoute("/_authenticated/checkout")({
	head: () => ({ meta: [
		{ title: "Checkout – GAJANANA" },
		{
			name: "description",
			content: "Enter your delivery details to place a GAJANANA order."
		},
		{
			name: "robots",
			content: "noindex, nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./admin.dashboard-DxEJG4_2.mjs");
var Route = createFileRoute("/_authenticated/admin/dashboard")({
	loader: ({ context }) => context.queryClient.ensureQueryData(adminOverviewOptions),
	head: () => ({ meta: adminMeta("Dashboard", "Secure GAJANANA store administration, catalogue and inventory overview.") }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AuthenticatedRouteRoute = Route$7.update({
	id: "/_authenticated",
	getParentRoute: () => Route$9
});
var AuthRoute = Route$13.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$9
});
var CartRoute = Route$6.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$9
});
var CategoriesRoute = Route$5.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => Route$9
});
var ResetPasswordRoute = Route$17.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$9
});
var SearchRoute = Route$18.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$9
});
var UnauthorizedRoute = Route$4.update({
	id: "/unauthorized",
	path: "/unauthorized",
	getParentRoute: () => Route$9
});
var WishlistRoute = Route$3.update({
	id: "/wishlist",
	path: "/wishlist",
	getParentRoute: () => Route$9
});
var AuthenticatedAccountRoute = Route$10.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminRoute = Route$2.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCheckoutRoute = Route$1.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AdminLoginRoute = Route$12.update({
	id: "/admin/login",
	path: "/admin/login",
	getParentRoute: () => Route$9
});
var BrandBrandRoute = Route$14.update({
	id: "/brand/$brand",
	path: "/brand/$brand",
	getParentRoute: () => Route$9
});
var CCategoryRoute = Route$15.update({
	id: "/c/$category",
	path: "/c/$category",
	getParentRoute: () => Route$9
});
var PSlugRoute = Route$16.update({
	id: "/p/$slug",
	path: "/p/$slug",
	getParentRoute: () => Route$9
});
var AuthenticatedAdminRouteChildren = {
	AuthenticatedAdminSectionRoute: Route$11.update({
		id: "/$section",
		path: "/$section",
		getParentRoute: () => AuthenticatedAdminRoute
	}),
	AuthenticatedAdminDashboardRoute: Route.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => AuthenticatedAdminRoute
	})
};
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAccountRoute,
	AuthenticatedAdminRoute: AuthenticatedAdminRoute._addFileChildren(AuthenticatedAdminRouteChildren),
	AuthenticatedCheckoutRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	CartRoute,
	CategoriesRoute,
	ResetPasswordRoute,
	SearchRoute,
	UnauthorizedRoute,
	WishlistRoute,
	AdminLoginRoute,
	BrandBrandRoute,
	CCategoryRoute,
	PSlugRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
