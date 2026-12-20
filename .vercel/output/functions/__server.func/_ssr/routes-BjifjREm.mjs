import { r as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { D as CreditCard, E as Expand, N as ArrowRight, O as CircleCheck, P as ArrowLeft, g as Megaphone, i as Truck, l as ShieldCheck, t as X } from "../_libs/lucide-react.mjs";
import { n as getDiscountPercent } from "./format-D0ndTdxO.mjs";
import { t as ProductCard } from "./ProductCard-BN-8lqqn.mjs";
import { t as homeQueryOptions } from "./routes-BmwlvL0D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BjifjREm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var DAY_MS = 864e5;
var INDIA_OFFSET_MS = 198e5;
var START_DAY = Math.floor(Date.parse("2026-12-05T00:00:00+05:30") / DAY_MS + INDIA_OFFSET_MS / DAY_MS);
function getDailyAdvertisementIndex(date, count) {
	if (count <= 0) return 0;
	return ((Math.floor((date.getTime() + INDIA_OFFSET_MS) / DAY_MS) - START_DAY) % count + count) % count;
}
var gajanana_watches_poster_png_asset_default = {
	version: 1,
	asset_id: "8260ce89-1433-4291-888b-4ee4b76cdf92",
	project_id: "3413d0be-f57b-419e-9895-43451e58e946",
	url: "/__l5e/assets-v1/8260ce89-1433-4291-888b-4ee4b76cdf92/gajanana-watches-poster.png",
	r2_key: "a/v1/3413d0be-f57b-419e-9895-43451e58e946/8260ce89-1433-4291-888b-4ee4b76cdf92/gajanana-watches-poster.png",
	original_filename: "gajanana-watches-poster.png",
	size: 2171001,
	content_type: "image/png",
	created_at: "2026-12-05T05:33:11Z"
};
var samples = [
	{
		id: "watch-film",
		title: "GAJANANA Watches",
		subtitle: "Company film",
		image: gajanana_watches_poster_png_asset_default.url,
		video: {
			version: 1,
			asset_id: "ec0ec8bf-ec21-4d1e-8018-75517b89ee38",
			project_id: "3413d0be-f57b-419e-9895-43451e58e946",
			url: "/__l5e/assets-v1/ec0ec8bf-ec21-4d1e-8018-75517b89ee38/gajanana-watch-film.mp4",
			r2_key: "a/v1/3413d0be-f57b-419e-9895-43451e58e946/ec0ec8bf-ec21-4d1e-8018-75517b89ee38/gajanana-watch-film.mp4",
			original_filename: "gajanana-watch-film.mp4",
			size: 2775309,
			content_type: "video/mp4",
			created_at: "2026-12-05T05:33:13Z"
		}.url,
		href: "/c/watches",
		sample: true,
		poster: false
	},
	{
		id: "watches",
		title: "Watches You Can Trust",
		subtitle: "GAJANANA · Watches",
		image: gajanana_watches_poster_png_asset_default.url,
		href: "/c/watches",
		sample: true,
		poster: true
	},
	{
		id: "kitchen",
		title: "Home & Kitchen",
		subtitle: "GAJANANA · Kitchen essentials",
		image: {
			version: 1,
			asset_id: "765353fb-5621-4a92-881c-54870dd129f2",
			project_id: "3413d0be-f57b-419e-9895-43451e58e946",
			url: "/__l5e/assets-v1/765353fb-5621-4a92-881c-54870dd129f2/gajanana-kitchen-poster.png",
			r2_key: "a/v1/3413d0be-f57b-419e-9895-43451e58e946/765353fb-5621-4a92-881c-54870dd129f2/gajanana-kitchen-poster.png",
			original_filename: "gajanana-kitchen-poster.png",
			size: 2083328,
			content_type: "image/png",
			created_at: "2026-12-05T05:33:11Z"
		}.url,
		href: "/c/home-kitchen",
		sample: true,
		poster: true
	},
	{
		id: "travel",
		title: "Bags & Travel",
		subtitle: "GAJANANA · Travel essentials",
		image: {
			version: 1,
			asset_id: "ba8d4866-0c0b-4472-890e-3694e915e6e0",
			project_id: "3413d0be-f57b-419e-9895-43451e58e946",
			url: "/__l5e/assets-v1/ba8d4866-0c0b-4472-890e-3694e915e6e0/gajanana-travel-poster.png",
			r2_key: "a/v1/3413d0be-f57b-419e-9895-43451e58e946/ba8d4866-0c0b-4472-890e-3694e915e6e0/gajanana-travel-poster.png",
			original_filename: "gajanana-travel-poster.png",
			size: 2577648,
			content_type: "image/png",
			created_at: "2026-12-05T05:33:11Z"
		}.url,
		href: "/c/bags-travel",
		sample: true,
		poster: true
	}
];
function CompanyAdvertisements({ banners }) {
	const items = [...samples, ...banners.map((banner) => ({
		id: banner.id,
		title: banner.title,
		subtitle: banner.subtitle,
		image: banner.image_url,
		href: banner.cta_href,
		sample: banner.placement === "promo",
		poster: false
	}))];
	const [index, setIndex] = (0, import_react.useState)(0);
	const [previewOpen, setPreviewOpen] = (0, import_react.useState)(false);
	const count = items.length;
	(0, import_react.useEffect)(() => {
		let lastDailyIndex = getDailyAdvertisementIndex(/* @__PURE__ */ new Date(), count);
		setIndex(lastDailyIndex);
		const timer = window.setInterval(() => {
			const next = getDailyAdvertisementIndex(/* @__PURE__ */ new Date(), count);
			if (next !== lastDailyIndex) {
				lastDailyIndex = next;
				setPreviewOpen(false);
				setIndex(next);
			}
		}, 15e3);
		return () => window.clearInterval(timer);
	}, [count]);
	const item = items[index] ?? items[0];
	if (!item) return null;
	const category = item.href.startsWith("/c/") ? item.href.slice(3) : null;
	const brand = item.href.startsWith("/brand/") ? item.href.slice(7) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Company Advertisements",
		className: "border-y border-border bg-surface-subtle py-8 sm:py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4 text-primary" }), " Company spotlight"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-primary sm:text-3xl",
							children: "Company Advertisements"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Previous advertisement",
							title: "Previous advertisement",
							onClick: () => setIndex((current) => (current - 1 + count) % count),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Next advertisement",
							title: "Next advertisement",
							onClick: () => setIndex((current) => (current + 1) % count),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 overflow-hidden rounded-lg border border-border bg-card",
					"aria-roledescription": "carousel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `relative flex items-center justify-center bg-navy-deep ${item.poster ? "h-[clamp(280px,58svh,420px)] sm:h-[clamp(360px,58svh,520px)]" : "aspect-video"}`,
						children: [
							item.video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: item.video,
								poster: item.image,
								controls: true,
								muted: true,
								playsInline: true,
								preload: "metadata",
								"aria-label": item.title,
								className: "h-full w-full object-contain"
							}, item.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: item.title,
								loading: "lazy",
								className: `h-full w-full ${item.poster ? "object-contain" : "object-cover"}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-3 top-3 rounded bg-card px-2 py-1 text-xs font-medium text-muted-foreground",
								children: item.sample ? "Sample advertisement" : "Advertisement"
							}),
							!item.video && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "icon",
								className: "absolute right-3 top-3",
								"aria-label": "View full poster",
								title: "View full poster",
								onClick: () => setPreviewOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, {})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							"aria-live": "polite",
							"aria-atomic": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-bold text-primary sm:text-2xl",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: item.subtitle
							})]
						}), category ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/c/$category",
								params: { category },
								children: ["Shop now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}) : brand ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/brand/$brand",
								params: { brand },
								children: ["Explore brand", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/categories",
								children: ["Explore collections", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-center text-xs text-muted-foreground",
					children: [
						index + 1,
						" / ",
						count
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: previewOpen,
					onOpenChange: setPreviewOpen,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: item.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: item.subtitle }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: item.title,
								className: "max-h-[70dvh] w-full object-contain"
							})
						]
					})
				})
			]
		})
	});
}
function Index() {
	const { data } = useSuspenseQuery(homeQueryOptions);
	const { categories, brands, banners, products } = data;
	const heroBanner = banners.find((b) => b.placement === "hero");
	const companyBanners = banners.filter((b) => b.placement === "company_ad");
	const advertisementBanners = companyBanners.length > 0 ? companyBanners : banners.filter((b) => b.placement === "promo");
	const bestSellers = products.filter((p) => p.is_bestseller).slice(0, 4);
	const trending = products.filter((p) => p.is_trending).slice(0, 4);
	const newArrivals = products.filter((p) => p.is_new_arrival).slice(0, 4);
	const specialOffers = products.filter((p) => getDiscountPercent(p.mrp, p.selling_price) >= 15).slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		false,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-scrollbar flex gap-2 overflow-x-auto border-b border-border bg-card px-4 py-2.5 md:hidden",
			children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/c/$category",
				params: { category: cat.slug },
				className: "shrink-0 rounded-full border border-border bg-surface-subtle px-3.5 py-1.5 text-xs font-semibold text-primary",
				children: cat.name
			}, cat.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-navy-deep text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: heroBanner?.image_url ?? "/images/hero-gajanana.jpg",
				alt: "Curated watches, sunglasses, cookware and bags at GAJANANA",
				className: "absolute inset-0 h-full w-full object-cover object-center opacity-45 sm:opacity-55"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-7xl px-4 py-14 sm:py-20 lg:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-[0.22em] text-gold",
						children: "Gajanana Group · Own-Inventory Store"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 max-w-xl text-4xl font-bold leading-tight sm:text-6xl",
						children: heroBanner?.title ?? "Discover Your Favourite Brands"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/90 sm:text-base",
						children: heroBanner?.subtitle ?? "Shop watches, sunglasses, kitchen essentials and travel accessories from brands you trust."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/c/$category",
							params: { category: "watches" },
							className: "inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-bold tracking-wider text-gold-foreground transition-opacity hover:opacity-90",
							children: [heroBanner?.cta_label ?? "SHOP NOW", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/categories",
							className: "inline-flex items-center rounded-md border border-primary-foreground/35 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10",
							children: "Browse All Brands"
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-primary sm:text-3xl",
					children: "Shop by Category"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/categories",
					className: "text-xs font-semibold uppercase tracking-wider text-primary hover:underline",
					children: "View All"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
				children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/c/$category",
					params: { category: cat.slug },
					className: "group relative overflow-hidden rounded-lg border border-border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[4/3] overflow-hidden bg-surface-subtle",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: cat.image_url,
							alt: cat.name,
							loading: "lazy",
							className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg font-bold text-primary",
							children: cat.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 line-clamp-1 text-xs text-muted-foreground",
							children: cat.description
						})]
					})]
				}, cat.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-surface-subtle py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-primary sm:text-3xl",
					children: "Shop by Brand"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9",
					children: brands.map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/brand/$brand",
						params: { brand: brand.slug },
						className: "flex min-h-16 items-center justify-center rounded-lg border border-border bg-card px-3 py-3 text-center font-display text-base font-bold tracking-wide text-primary transition-colors hover:border-gold hover:bg-accent",
						children: brand.name
					}, brand.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyAdvertisements, { banners: advertisementBanners }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-primary sm:text-3xl",
					children: "Best Sellers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/c/$category",
					params: { category: "watches" },
					className: "text-xs font-semibold uppercase tracking-wider text-primary hover:underline",
					children: "Explore"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
				children: bestSellers.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold text-primary sm:text-3xl",
				children: "Trending Now"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
				children: trending.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-surface-subtle py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-primary sm:text-3xl",
					children: "New Arrivals"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
					children: newArrivals.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})]
			})
		}),
		specialOffers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold text-primary sm:text-3xl",
				children: "Special Offers"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
				children: specialOffers.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-border bg-card py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold text-primary sm:text-3xl",
						children: "Why Shop with GAJANANA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4",
						children: [
							{
								icon: ShieldCheck,
								title: "100% Genuine Stock",
								desc: "Own-inventory retail by Gajanana Group — never third-party marketplace listings."
							},
							{
								icon: CircleCheck,
								title: "Official GST Billing",
								desc: "Billed directly by Sri Gajanana Times, Enterprises, or Associates."
							},
							{
								icon: Truck,
								title: "Bengaluru Own Delivery",
								desc: "Handled by our own delivery team across serviceable Bengaluru PIN codes."
							},
							{
								icon: CreditCard,
								title: "Secure Online Payments",
								desc: "UPI, debit & credit cards, and net banking. No Cash on Delivery."
							}
						].map((item) => {
							const Icon = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border bg-surface-subtle p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6 text-primary" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm font-semibold text-primary",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs leading-relaxed text-muted-foreground",
										children: item.desc
									})
								]
							}, item.title);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-xs text-muted-foreground",
						children: "Note: Starter listings marked “Sample” are placeholder SKUs for previewing the catalogue and can be replaced with your live inventory."
					})
				]
			})
		})
	] });
}
//#endregion
export { Index as component };
