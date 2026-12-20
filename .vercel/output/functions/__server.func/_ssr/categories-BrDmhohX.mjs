import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as directoryQueryOptions } from "./categories-CKTmlZ0A.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/categories-BrDmhohX.js
var import_jsx_runtime = require_jsx_runtime();
function CategoriesDirectoryPage() {
	const { data } = useSuspenseQuery(directoryQueryOptions);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-bold text-primary sm:text-4xl",
				children: "Shop by Category"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4",
				children: data.categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/c/$category",
					params: { category: cat.slug },
					className: "overflow-hidden rounded-lg border border-border bg-card hover:shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[4/3] bg-surface-subtle",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: cat.image_url,
							alt: cat.name,
							loading: "lazy",
							className: "h-full w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg font-bold text-primary",
							children: cat.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-muted-foreground",
							children: cat.description
						})]
					})]
				}, cat.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 text-2xl font-bold text-primary sm:text-3xl",
				children: "Our Trusted Brands"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
				children: data.brands.map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/brand/$brand",
					params: { brand: brand.slug },
					className: "rounded-lg border border-border bg-card p-4 transition-colors hover:border-gold hover:bg-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-bold text-primary",
						children: brand.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 line-clamp-2 text-xs text-muted-foreground",
						children: brand.description
					})]
				}, brand.id))
			})
		]
	});
}
//#endregion
export { CategoriesDirectoryPage as component };
