import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { p as Package, u as Search } from "../_libs/lucide-react.mjs";
import { n as adminOrdersOptions, r as adminOverviewOptions } from "./admin-query-Ca_rSjgA.mjs";
import { t as formatINR } from "./format-D0ndTdxO.mjs";
import { t as Route } from "./admin._section-DRafqqgH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin._section-YPnLfvwW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminProductRecords({ products, inventory = false }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const filtered = products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mb-5 max-w-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				"aria-label": "Filter catalogue",
				placeholder: "Search by product or SKU",
				value: query,
				onChange: (e) => setQuery(e.target.value),
				className: "bg-card pl-9"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto border-y border-border bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[600px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-secondary text-xs text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "Product / SKU"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: inventory ? "Stock units" : "Price"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "Catalogue type"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: filtered.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: product.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: product.sku
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-4 font-medium",
							children: inventory ? product.stock_quantity : formatINR(product.selling_price)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-4",
							children: inventory ? product.stock_quantity > 0 ? "In stock" : "Out of stock" : product.is_active ? "Active" : "Inactive"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded px-2 py-1 text-xs ${product.is_sample ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`,
								children: product.is_sample ? "Sample" : "Live"
							})
						})
					] }, product.id))
				})]
			})
		}),
		filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-8 text-center text-sm text-muted-foreground",
			children: "No products match your search."
		}),
		products.some((product) => product.is_sample) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-xs text-muted-foreground",
			children: "Sample catalogue items are not verified sellable inventory."
		})
	] });
}
function AdminCustomerRecords({ customers }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-x-auto border-y border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[500px] text-left text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
				className: "bg-secondary text-xs text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Mobile"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Registered"
					})
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
				className: "divide-y divide-border",
				children: customers.map((customer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-4",
						children: customer.full_name || "Name not added"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-4",
						children: customer.phone || "Not provided"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-4",
						children: new Intl.DateTimeFormat("en-IN", {
							dateStyle: "medium",
							timeZone: "Asia/Kolkata"
						}).format(new Date(customer.created_at))
					})
				] }, customer.id))
			})]
		}), customers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-8 text-center text-sm text-muted-foreground",
			children: "No customer profiles yet."
		})]
	});
}
function AdminUnavailable({ title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-y border-border py-14 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "mx-auto h-9 w-9 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-sans text-lg font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground",
				children: detail
			})
		]
	});
}
function formatOrderDate(value) {
	return new Intl.DateTimeFormat("en-IN", {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone: "Asia/Kolkata"
	}).format(new Date(value));
}
function AdminOrders() {
	const { data: orders } = useSuspenseQuery(adminOrdersOptions);
	const [query, setQuery] = (0, import_react.useState)("");
	const normalizedQuery = query.trim().toLowerCase();
	const filteredOrders = orders.filter((order) => `${order.order_number} ${order.customer_name} ${order.customer_email} ${order.customer_phone}`.toLowerCase().includes(normalizedQuery));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-sans text-lg font-semibold",
			children: "Customer orders"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: [
				"Latest ",
				orders.length,
				" orders · payment is not configured"
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				"aria-label": "Search orders",
				placeholder: "Search order, name, email or phone",
				value: query,
				onChange: (event) => setQuery(event.target.value),
				className: "bg-card pl-9"
			})]
		})]
	}), filteredOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "border-y border-border py-12 text-center text-sm text-muted-foreground",
		children: orders.length === 0 ? "No customer orders have been placed yet." : "No orders match your search."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: filteredOrders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-lg border border-border bg-card p-5 shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold text-primary",
						children: order.order_number
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: formatOrderDate(order.created_at)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground",
							children: order.status.replaceAll("_", " ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground",
							children: "Payment not collected"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 py-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Customer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-medium",
							children: order.customer_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 break-all text-sm text-muted-foreground",
							children: order.customer_email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `tel:${order.customer_phone}`,
							className: "mt-1 inline-block text-sm text-primary hover:underline",
							children: order.customer_phone
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Delivery address"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("address", {
							className: "mt-2 whitespace-pre-line text-sm not-italic leading-relaxed",
							children: [
								order.address_line1,
								order.address_line2,
								`${order.city}, ${order.state} ${order.postal_code}`
							].filter(Boolean).join("\n")
						}),
						order.delivery_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: ["Delivery note: ", order.delivery_notes]
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Items"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 divide-y divide-border",
							children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-wrap justify-between gap-x-4 gap-y-1 py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									item.product_name_snapshot,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: ["× ", item.quantity]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-2 text-xs text-muted-foreground",
										children: ["SKU ", item.sku_snapshot]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: formatINR(item.unit_price * item.quantity)
								})]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "ml-auto mt-3 max-w-xs space-y-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted-foreground",
										children: "MRP total"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(order.mrp_total) })]
								}),
								order.savings_total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Discount savings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["-", formatINR(order.savings_total)] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between border-t border-border pt-2 font-semibold text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Order value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(order.subtotal) })]
								})
							]
						})
					]
				})
			]
		}, order.id))
	})] });
}
function AdminSectionPage() {
	const section = Route.useLoaderData();
	const { data } = useSuspenseQuery(adminOverviewOptions);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-widest text-muted-foreground",
				children: "Store operations"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-sans text-3xl font-bold text-primary",
				children: section.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7",
				children: [
					section.slug === "products" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminProductRecords, { products: data.products }),
					section.slug === "inventory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminProductRecords, {
						products: data.products,
						inventory: true
					}),
					section.slug === "customers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminCustomerRecords, { customers: data.customers }),
					section.slug === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOrders, {}),
					section.slug === "payments" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminUnavailable, {
						title: "Payment setup required",
						detail: "Razorpay / UPI is not connected. Collections, refunds and settlement records are not available yet."
					}),
					section.slug === "delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminUnavailable, {
						title: "Delivery setup required",
						detail: "Bengaluru serviceable PIN codes and delivery assignments have not been configured. No deliveries are scheduled."
					}),
					section.slug === "offers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminUnavailable, {
						title: "No configured offers",
						detail: "No approved offer records are connected. Sample advertisements are not customer discounts."
					}),
					section.slug === "reports" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-sans text-lg font-semibold",
							children: "Catalogue report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-4 divide-y divide-border border-y border-border text-sm",
							children: [
								["Total products", data.products.length],
								["Live products", data.products.filter((p) => !p.is_sample).length],
								["Sample products", data.products.filter((p) => p.is_sample).length],
								["Active listings", data.products.filter((p) => p.is_active).length],
								["Live out-of-stock products", data.products.filter((p) => !p.is_sample && p.stock_quantity === 0).length]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-3 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-semibold",
									children: value
								})]
							}, label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-sm text-muted-foreground",
							children: "Sales and payment reports are unavailable until checkout and payment recording are connected."
						})
					] })
				]
			})
		]
	});
}
//#endregion
export { AdminSectionPage as component };
