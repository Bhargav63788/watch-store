import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BAPvlW23.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-DrdChm3G.mjs";
import { t as Input } from "./input-8rrR9Z54.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { O as CircleCheck, P as ArrowLeft, l as ShieldCheck } from "../_libs/lucide-react.mjs";
import { r as placeCustomerOrder } from "./demo-orders-COHJjAqL.mjs";
import { t as formatINR } from "./format-D0ndTdxO.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { n as useStoreState } from "./store-state-CZeKc9bL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-DvPT2TY-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
function CheckoutPage() {
	const { cart, cartHydrated, clearCart } = useStoreState();
	useNavigate();
	const placeOrder = useServerFn(placeCustomerOrder);
	const [customerName, setCustomerName] = import_react.useState("");
	const [customerEmail, setCustomerEmail] = import_react.useState("");
	const [customerPhone, setCustomerPhone] = import_react.useState("");
	const [addressLine1, setAddressLine1] = import_react.useState("");
	const [addressLine2, setAddressLine2] = import_react.useState("");
	const [city, setCity] = import_react.useState("");
	const [state, setState] = import_react.useState("");
	const [postalCode, setPostalCode] = import_react.useState("");
	const [deliveryNotes, setDeliveryNotes] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const [order, setOrder] = import_react.useState(null);
	import_react.useEffect(() => {
		let active = true;
		supabase.auth.getUser().then(({ data, error: userError }) => {
			if (userError) {
				if (active) setError("Your account email could not be loaded. Please enter it below.");
				return;
			}
			if (active && data.user?.email) setCustomerEmail((current) => current || data.user.email || "");
		}).catch(() => {
			if (active) setError("Your account email could not be loaded. Please enter it below.");
		});
		return () => {
			active = false;
		};
	}, []);
	const subtotal = cart.reduce((total, item) => total + item.product.selling_price * item.quantity, 0);
	const mrpTotal = cart.reduce((total, item) => total + item.product.mrp * item.quantity, 0);
	const savings = Math.max(0, mrpTotal - subtotal);
	async function submitOrder(event) {
		event.preventDefault();
		setError("");
		setPending(true);
		try {
			const orderInput = {
				customerName,
				customerEmail,
				customerPhone,
				addressLine1,
				addressLine2,
				city,
				state,
				postalCode,
				deliveryNotes,
				items: cart.map(({ product, quantity }) => ({
					productId: product.id,
					quantity
				}))
			};
			const createdOrder = await placeOrder({ data: orderInput });
			clearCart();
			setOrder({
				order_number: createdOrder.order_number,
				subtotal: createdOrder.subtotal
			});
		} catch (submitError) {
			setError(submitError instanceof Error ? submitError.message : "Your order could not be saved. Please try again.");
		} finally {
			setPending(false);
		}
	}
	if (!cartHydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-5xl px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "status",
			className: "text-sm text-muted-foreground",
			children: "Loading your cart…"
		})
	});
	if (order) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-2xl px-4 py-12 sm:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-border bg-card p-6 text-center shadow-sm sm:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto h-12 w-12 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold",
					children: "Order request received"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-semibold text-primary",
					children: "Thank you for your order"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: ["Reference ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-foreground",
						children: order.order_number
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 rounded-lg bg-surface-subtle p-4 text-left text-sm leading-relaxed text-muted-foreground",
					children: [
						"Your order value is ",
						formatINR(order.subtotal),
						". It is pending admin review while delivery availability is checked. No payment has been collected; payment will be arranged after the store confirms your order."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Continue shopping"
					})
				})
			]
		})
	});
	if (cart.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-3xl px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-lg border border-border bg-card p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold text-primary",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Add items to your cart before checkout."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Continue shopping"
					})
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-8 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/cart",
				className: "inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to cart"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-[0.18em] text-gold",
						children: "Secure checkout"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl font-semibold text-primary sm:text-4xl",
						children: "Delivery details"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Enter your contact and address details. The store will review delivery availability before confirming your order."
					}),
					false
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 grid gap-6 lg:grid-cols-[1fr_360px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (event) => void submitOrder(event),
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-sans text-lg font-semibold text-primary",
								children: "Contact information"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "checkout-name",
											children: "Full name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "checkout-name",
											autoComplete: "name",
											maxLength: 80,
											required: true,
											value: customerName,
											onChange: (event) => setCustomerName(event.target.value),
											className: "mt-2 h-11"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "checkout-email",
										children: "Email address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "checkout-email",
										type: "email",
										autoComplete: "email",
										maxLength: 254,
										required: true,
										value: customerEmail,
										onChange: (event) => setCustomerEmail(event.target.value),
										className: "mt-2 h-11"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "checkout-phone",
										children: "Mobile number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "checkout-phone",
										type: "tel",
										inputMode: "tel",
										autoComplete: "tel",
										maxLength: 16,
										pattern: "[0-9]{10}",
										title: "Enter a valid Indian mobile number.",
										required: true,
										value: customerPhone,
										onChange: (event) => setCustomerPhone(event.target.value),
										placeholder: "9876543210",
										className: "mt-2 h-11"
									})] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-sans text-lg font-semibold text-primary",
								children: "Delivery address"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "checkout-address1",
											children: "Address line 1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "checkout-address1",
											autoComplete: "address-line1",
											maxLength: 200,
											required: true,
											value: addressLine1,
											onChange: (event) => setAddressLine1(event.target.value),
											placeholder: "House / flat, street, area",
											className: "mt-2 h-11"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											htmlFor: "checkout-address2",
											children: [
												"Address line 2",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-normal text-muted-foreground",
													children: "(optional)"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "checkout-address2",
											autoComplete: "address-line2",
											maxLength: 200,
											value: addressLine2,
											onChange: (event) => setAddressLine2(event.target.value),
											placeholder: "Apartment, landmark, etc.",
											className: "mt-2 h-11"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "checkout-city",
										children: "City"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "checkout-city",
										autoComplete: "address-level2",
										maxLength: 80,
										required: true,
										value: city,
										onChange: (event) => setCity(event.target.value),
										className: "mt-2 h-11"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "checkout-state",
										children: "State"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "checkout-state",
										autoComplete: "address-level1",
										maxLength: 80,
										required: true,
										value: state,
										onChange: (event) => setState(event.target.value),
										className: "mt-2 h-11"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "checkout-pin",
										children: "PIN code"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "checkout-pin",
										inputMode: "numeric",
										autoComplete: "postal-code",
										maxLength: 6,
										pattern: "[1-9][0-9]{5}",
										required: true,
										value: postalCode,
										onChange: (event) => setPostalCode(event.target.value),
										placeholder: "6-digit PIN code",
										className: "mt-2 h-11"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											htmlFor: "checkout-notes",
											children: [
												"Delivery instructions",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-normal text-muted-foreground",
													children: "(optional)"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "checkout-notes",
											maxLength: 500,
											value: deliveryNotes,
											onChange: (event) => setDeliveryNotes(event.target.value),
											placeholder: "Add a landmark or delivery note",
											className: "mt-2"
										})]
									})
								]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: pending,
							className: "h-12 w-full text-base",
							children: pending ? "Submitting order…" : "Place order"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "h-fit rounded-xl border border-border bg-surface-subtle p-5 lg:sticky lg:top-28",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-sans text-sm font-bold uppercase tracking-wider text-primary",
							children: "Order summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 divide-y divide-border",
							children: cart.map(({ product, quantity }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-3 py-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate font-medium text-primary",
										children: product.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["Qty ", quantity]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 font-medium",
									children: formatINR(product.selling_price * quantity)
								})]
							}, product.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-3 space-y-2 border-t border-border pt-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted-foreground",
										children: "MRP total"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(mrpTotal) })]
								}),
								savings > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Discount savings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["-", formatINR(savings)] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between border-t border-border pt-3 text-base font-bold text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Order value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(subtotal) })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-lg border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 font-semibold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " No payment collected now"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: "Your order will be saved as pending. The admin will review stock and delivery availability, then contact you about payment."
							})]
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { CheckoutPage as component };
