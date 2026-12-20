import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as SlidersHorizontal, t as X } from "../_libs/lucide-react.mjs";
import { n as getDiscountPercent } from "./format-D0ndTdxO.mjs";
import { t as ProductCard } from "./ProductCard-BN-8lqqn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CatalogBrowser-UTAzoO4U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CatalogBrowser({ title, subtitle, products, hideBrandFilter = false }) {
	const [selectedBrands, setSelectedBrands] = import_react.useState([]);
	const [maxPrice, setMaxPrice] = import_react.useState(2e4);
	const [minDiscount, setMinDiscount] = import_react.useState(0);
	const [inStockOnly, setInStockOnly] = import_react.useState(false);
	const [sortBy, setSortBy] = import_react.useState("popularity");
	const [filtersOpen, setFiltersOpen] = import_react.useState(false);
	const availableBrands = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of products) map.set(p.brand.slug, p.brand.name);
		return Array.from(map.entries()).map(([slug, name]) => ({
			slug,
			name
		}));
	}, [products]);
	const filtered = import_react.useMemo(() => {
		return [...products.filter((p) => {
			if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand.slug)) return false;
			if (p.selling_price > maxPrice) return false;
			if (getDiscountPercent(p.mrp, p.selling_price) < minDiscount) return false;
			if (inStockOnly && p.stock_quantity <= 0) return false;
			return true;
		})].sort((a, b) => {
			if (sortBy === "price_asc") return a.selling_price - b.selling_price;
			if (sortBy === "price_desc") return b.selling_price - a.selling_price;
			if (sortBy === "newest") return Number(b.is_new_arrival) - Number(a.is_new_arrival);
			const scoreA = (a.is_bestseller ? 2 : 0) + (a.is_trending ? 1 : 0);
			return (b.is_bestseller ? 2 : 0) + (b.is_trending ? 1 : 0) - scoreA;
		});
	}, [
		products,
		selectedBrands,
		maxPrice,
		minDiscount,
		inStockOnly,
		sortBy
	]);
	function toggleBrand(slug) {
		setSelectedBrands((prev) => prev.includes(slug) ? prev.filter((b) => b !== slug) : [...prev, slug]);
	}
	function resetFilters() {
		setSelectedBrands([]);
		setMaxPrice(2e4);
		setMinDiscount(0);
		setInStockOnly(false);
	}
	const activeFilterCount = selectedBrands.length + (maxPrice < 2e4 ? 1 : 0) + (minDiscount > 0 ? 1 : 0) + (inStockOnly ? 1 : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-bold text-primary sm:text-4xl",
					children: title
				}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFiltersOpen((o) => !o),
							className: "inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-primary hover:bg-secondary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4" }),
								"Filters",
								activeFilterCount > 0 ? ` (${activeFilterCount})` : ""
							]
						}),
						activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: resetFilters,
							className: "inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), " Clear"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted-foreground",
							children: [filtered.length, " products"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-xs font-medium text-muted-foreground",
					children: ["Sort by", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: sortBy,
						onChange: (e) => setSortBy(e.target.value),
						className: "rounded-md border border-input bg-card px-2.5 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "popularity",
								children: "Popularity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "price_asc",
								children: "Price: Low to High"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "price_desc",
								children: "Price: High to Low"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "newest",
								children: "New Arrivals"
							})
						]
					})]
				})]
			}),
			filtersOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 rounded-lg border border-border bg-surface-subtle p-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					!hideBrandFilter && availableBrands.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: "Brand"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: availableBrands.map((b) => {
							const active = selectedBrands.includes(b.slug);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleBrand(b.slug),
								className: `rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary"}`,
								children: b.name
							}, b.slug);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: ["Max Price: ₹", maxPrice.toLocaleString("en-IN")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 1500,
						max: 2e4,
						step: 500,
						value: maxPrice,
						onChange: (e) => setMaxPrice(Number(e.target.value)),
						className: "mt-3 w-full accent-primary"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: "Discount"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: [
							0,
							10,
							15
						].map((pct) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMinDiscount(pct),
							className: `rounded-full border px-2.5 py-1 text-xs font-medium ${minDiscount === pct ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`,
							children: pct === 0 ? "Any" : `${pct}%+`
						}, pct))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: inStockOnly,
								onChange: (e) => setInStockOnly(e.target.checked),
								className: "h-4 w-4 accent-primary"
							}), "In Stock Only"]
						})
					})
				]
			}),
			filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-lg border border-border bg-surface-subtle p-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-medium text-primary",
					children: "No matching products found."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: resetFilters,
					className: "mt-3 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
					children: "Reset Filters"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4",
				children: filtered.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
			})
		]
	});
}
//#endregion
export { CatalogBrowser as t };
