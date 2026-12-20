import { r as __toESM } from "../_runtime.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { A as Building2, O as CircleCheck, S as Heart, d as Plus, l as ShieldCheck, m as Minus, s as ShoppingBag } from "../_libs/lucide-react.mjs";
import { n as getDiscountPercent, t as formatINR } from "./format-D0ndTdxO.mjs";
import { n as useStoreState } from "./store-state-CZeKc9bL.mjs";
import { t as ProductCard } from "./ProductCard-BN-8lqqn.mjs";
import { n as productQueryOptions, t as Route } from "./p._slug-OrcUM2lI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/p._slug-Bi90J3T0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductDetailPage() {
	const { slug } = Route.useParams();
	const { data } = useSuspenseQuery(productQueryOptions(slug));
	const navigate = useNavigate();
	const { addToCart, toggleWishlist, isWishlisted } = useStoreState();
	const [activeIndex, setActiveIndex] = import_react.useState(0);
	const [qty, setQty] = import_react.useState(1);
	import_react.useEffect(() => {
		setActiveIndex(0);
		setQty(1);
	}, [slug]);
	const product = data.product;
	if (!product) return null;
	const images = product.images.length > 0 ? product.images : [{
		id: "fallback",
		image_url: "/images/watch-classic.jpg",
		alt_text: product.name,
		display_order: 1
	}];
	const discount = getDiscountPercent(product.mrp, product.selling_price);
	const inStock = product.stock_quantity > 0;
	const wishlisted = isWishlisted(product.id);
	const specEntries = Object.entries(product.specifications);
	const galleryRef = import_react.useRef(null);
	function selectImage(idx) {
		setActiveIndex(idx);
		const el = galleryRef.current;
		if (el) el.scrollTo({
			left: idx * el.clientWidth,
			behavior: "smooth"
		});
	}
	function handleBuyNow() {
		if (!product) return;
		addToCart(product, qty);
		navigate({ to: "/checkout" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 py-6 pb-28 sm:py-8 md:pb-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Breadcrumb",
				className: "mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "hover:text-primary",
						children: "Home"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/c/$category",
						params: { category: product.category.slug },
						className: "hover:text-primary",
						children: product.category.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/brand/$brand",
						params: { brand: product.brand.slug },
						className: "hover:text-primary",
						children: product.brand.name
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: galleryRef,
					onScroll: (e) => {
						const el = e.currentTarget;
						if (el.clientWidth > 0) setActiveIndex(Math.round(el.scrollLeft / el.clientWidth));
					},
					className: "no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-lg border border-border bg-surface-subtle",
					children: images.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full shrink-0 snap-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: img.image_url,
							alt: img.alt_text || product.name,
							className: "aspect-square w-full object-cover"
						})
					}, img.id))
				}), images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex gap-2",
					children: images.map((img, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => selectImage(idx),
						className: `h-16 w-16 overflow-hidden rounded-md border-2 ${activeIndex === idx ? "border-primary" : "border-border opacity-75"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: img.image_url,
							alt: img.alt_text || product.name,
							className: "h-full w-full object-cover"
						})
					}, img.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/brand/$brand",
							params: { brand: product.brand.slug },
							className: "text-xs font-bold uppercase tracking-widest text-gold-foreground bg-accent px-2.5 py-1 rounded",
							children: product.brand.name
						}), product.is_sample && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground",
							children: "Sample Listing"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: ["SKU: ", product.sku]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-baseline gap-2.5 border-y border-border py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl font-bold text-primary",
								children: formatINR(product.selling_price)
							}),
							discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base text-muted-foreground line-through",
								children: formatINR(product.mrp)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground",
								children: [discount, "% OFF"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-full text-xs text-muted-foreground",
								children: "Inclusive of all taxes"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-4 w-4 ${inStock ? "text-primary" : "text-destructive"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: inStock ? `In Stock (${product.stock_quantity} available)` : "Currently Out of Stock"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center rounded-md border border-border bg-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Decrease quantity",
										onClick: () => setQty((q) => Math.max(1, q - 1)),
										className: "flex h-10 w-10 items-center justify-center text-primary hover:bg-secondary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-10 text-center text-sm font-semibold",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Increase quantity",
										onClick: () => setQty((q) => Math.min(product.stock_quantity || 1, q + 1)),
										className: "flex h-10 w-10 items-center justify-center text-primary hover:bg-secondary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !inStock,
								onClick: () => addToCart(product, qty),
								className: "hidden flex-1 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-navy-deep disabled:opacity-50 md:inline-flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" }), " Add to Cart"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !inStock,
								onClick: handleBuyNow,
								className: "hidden flex-1 items-center justify-center rounded-md bg-gold px-5 py-3 text-sm font-bold text-gold-foreground hover:opacity-90 disabled:opacity-50 md:inline-flex",
								children: "Buy Now"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleWishlist(product),
								"aria-label": wishlisted ? "Remove from wishlist" : "Save to wishlist",
								className: "flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-primary hover:bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-5 w-5 ${wishlisted ? "fill-destructive text-destructive" : ""}` })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-sans text-xs font-semibold uppercase tracking-wider text-primary",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
								children: product.description
							})] }),
							specEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-sans text-xs font-semibold uppercase tracking-wider text-primary",
								children: "Specifications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-2 divide-y divide-border rounded-lg border border-border bg-surface-subtle text-sm",
								children: specEntries.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted-foreground",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-medium text-foreground",
										children: v
									})]
								}, k))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-card p-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Warranty"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-muted-foreground",
										children: product.warranty_info
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-card p-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }), " Sold & Billed By"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-muted-foreground",
										children: [product.entity.name, " (Gajanana Group)"]
									})]
								})]
							})
						]
					})
				] })]
			}),
			data.sameBrand.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl font-bold text-primary",
					children: ["More from ", product.brand.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
					children: data.sameBrand.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})]
			}),
			data.related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-2xl font-bold text-primary",
					children: ["Related in ", product.category.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
					children: data.related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-14 left-0 right-0 z-40 flex items-center gap-2 border-t border-border bg-card px-4 py-2.5 shadow-lg md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: !inStock,
					onClick: () => addToCart(product, qty),
					className: "flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" }), " Add to Cart"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: !inStock,
					onClick: handleBuyNow,
					className: "flex flex-1 items-center justify-center rounded-md bg-gold py-3 text-sm font-bold text-gold-foreground disabled:opacity-50",
					children: "Buy Now"
				})]
			})
		]
	});
}
//#endregion
export { ProductDetailPage as component };
