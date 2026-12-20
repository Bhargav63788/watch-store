import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { S as Heart, s as ShoppingBag } from "../_libs/lucide-react.mjs";
import { n as getDiscountPercent, t as formatINR } from "./format-D0ndTdxO.mjs";
import { n as useStoreState } from "./store-state-CZeKc9bL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ProductCard-BN-8lqqn.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const { addToCart, toggleWishlist, isWishlisted } = useStoreState();
	const navigate = useNavigate();
	const wishlisted = isWishlisted(product.id);
	const discount = getDiscountPercent(product.mrp, product.selling_price);
	const primaryImage = product.images[0]?.image_url ?? "/images/watch-classic.jpg";
	const inStock = product.stock_quantity > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/5] w-full overflow-hidden bg-surface-subtle",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/p/$slug",
					params: { slug: product.slug },
					className: "block h-full w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: primaryImage,
						alt: product.images[0]?.alt_text || product.name,
						loading: "lazy",
						className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => toggleWishlist(product),
					"aria-label": wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`,
					className: "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm transition-colors hover:bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${wishlisted ? "fill-destructive text-destructive" : ""}` })
				}),
				discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "absolute left-2 top-2 rounded bg-primary px-1.5 py-0.5 text-[11px] font-semibold text-primary-foreground",
					children: [discount, "% OFF"]
				}),
				product.is_sample && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-2 left-2 rounded bg-card/90 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
					children: "Sample"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/brand/$brand",
					params: { brand: product.brand.slug },
					className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary",
					children: product.brand.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/p/$slug",
					params: { slug: product.slug },
					className: "mt-1 line-clamp-2 text-sm font-medium leading-snug text-foreground hover:text-primary",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap items-baseline gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-base font-bold text-primary",
						children: formatINR(product.selling_price)
					}), discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground line-through",
						children: formatINR(product.mrp)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: !inStock,
					onClick: () => addToCart(product, 1),
					className: "mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-3.5 w-3.5" }), inStock ? "Add to Cart" : "Out of Stock"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: !inStock,
					onClick: () => {
						addToCart(product, 1);
						navigate({ to: "/checkout" });
					},
					className: "mt-2 flex w-full items-center justify-center rounded-md bg-gold px-3 py-2 text-xs font-bold text-gold-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
					children: "Buy Now"
				})
			]
		})]
	});
}
//#endregion
export { ProductCard as t };
