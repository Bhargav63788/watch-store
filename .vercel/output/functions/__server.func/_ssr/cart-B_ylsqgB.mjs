import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { N as ArrowRight, a as Trash2, d as Plus, m as Minus, s as ShoppingBag } from "../_libs/lucide-react.mjs";
import { t as formatINR } from "./format-D0ndTdxO.mjs";
import { n as useStoreState } from "./store-state-CZeKc9bL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-B_ylsqgB.js
var import_jsx_runtime = require_jsx_runtime();
function CartPage() {
	const { cart, updateCartQty, removeFromCart } = useStoreState();
	const mrpTotal = cart.reduce((sum, i) => sum + i.product.mrp * i.quantity, 0);
	const subtotal = cart.reduce((sum, i) => sum + i.product.selling_price * i.quantity, 0);
	const savings = Math.max(0, mrpTotal - subtotal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-bold text-primary sm:text-4xl",
			children: "Shopping Cart"
		}), cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-lg border border-border bg-surface-subtle p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-base font-medium text-primary",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Add watches, sunglasses, kitchenware, or bags to get started."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-5 inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
					children: "Continue Shopping"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 lg:col-span-2",
				children: cart.map(({ product, quantity }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 rounded-lg border border-border bg-card p-3 sm:p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/p/$slug",
						params: { slug: product.slug },
						className: "h-24 w-20 shrink-0 overflow-hidden rounded bg-surface-subtle",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: product.images[0]?.image_url ?? "/images/watch-classic.jpg",
							alt: product.name,
							className: "h-full w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: product.brand.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/p/$slug",
								params: { slug: product.slug },
								className: "text-sm font-semibold text-primary hover:underline",
								children: product.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-bold text-primary",
									children: formatINR(product.selling_price)
								}), product.mrp > product.selling_price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground line-through",
									children: formatINR(product.mrp)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto flex items-center justify-between pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center rounded border border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Decrease quantity",
											onClick: () => updateCartQty(product.id, quantity - 1),
											className: "flex h-8 w-8 items-center justify-center text-primary hover:bg-secondary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 text-center text-xs font-semibold",
											children: quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Increase quantity",
											onClick: () => updateCartQty(product.id, quantity + 1),
											className: "flex h-8 w-8 items-center justify-center text-primary hover:bg-secondary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => removeFromCart(product.id),
									className: "inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Remove"]
								})]
							})
						]
					})]
				}, product.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "h-fit rounded-lg border border-border bg-surface-subtle p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-sans text-sm font-bold uppercase tracking-wider text-primary",
						children: "Order Summary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: "MRP Total"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(mrpTotal) })]
							}),
							savings > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Discount Savings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["-", formatINR(savings)] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between border-t border-border pt-3 text-base font-bold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(subtotal) })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/checkout",
						className: "mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90",
						children: ["Continue to checkout ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-xs leading-relaxed text-muted-foreground",
						children: "Payment is not collected at checkout. The store will review your order and delivery details."
					})
				]
			})]
		})]
	});
}
//#endregion
export { CartPage as component };
