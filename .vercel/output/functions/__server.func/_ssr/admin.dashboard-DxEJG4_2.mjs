import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { M as ArrowUpRight, j as Boxes, l as ShieldCheck, n as Users, p as Package } from "../_libs/lucide-react.mjs";
import { i as adminSections, r as adminOverviewOptions } from "./admin-query-Ca_rSjgA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.dashboard-DxEJG4_2.js
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const { data } = useSuspenseQuery(adminOverviewOptions);
	const stats = [
		{
			title: "Catalogue products",
			value: data.products.length,
			icon: Package,
			note: `${data.products.filter((p) => p.is_sample).length} sample items`
		},
		{
			title: "Registered profiles",
			value: data.customers.length,
			icon: Users,
			note: "Saved account profiles"
		},
		{
			title: "Live inventory units",
			value: data.products.filter((p) => !p.is_sample).reduce((total, p) => total + p.stock_quantity, 0),
			icon: Boxes,
			note: "Sample stock excluded"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-muted-foreground",
						children: "Store overview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-sans text-3xl font-bold text-primary",
						children: "Dashboard"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 break-all text-sm text-muted-foreground",
						children: data.email
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), data.isOwner ? "Primary owner" : "Secondary administrator"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-3",
				children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-lg border border-border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: stat.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(stat.icon, { className: "h-5 w-5 text-primary" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-3xl font-semibold",
							children: stat.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: stat.note
						})
					]
				}, stat.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-9",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-sans text-lg font-semibold",
					children: "Store operations"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: adminSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "h-auto justify-between bg-card px-4 py-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin/$section",
							params: { section: section.slug },
							children: [section.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground" })]
						})
					}, section.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-9 border-t border-border pt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-sans text-lg font-semibold",
					children: "Operational readiness"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-4 divide-y divide-border text-sm",
					children: [
						["Catalogue & profiles", "Connected"],
						["Orders", "Pending orders connected"],
						["Razorpay / UPI", "Not connected — no payment collected"],
						["Delivery PIN codes", "Admin review before confirmation"],
						["Offers", "Not configured"]
					].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-between gap-2 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium",
							children: value
						})]
					}, label))
				})]
			})
		]
	});
}
//#endregion
export { AdminDashboard as component };
