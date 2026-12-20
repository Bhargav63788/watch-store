import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-state-CZeKc9bL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var StoreStateContext = import_react.createContext(null);
var CART_KEY = "gajanana_cart_v1";
var WISHLIST_KEY = "gajanana_wishlist_v1";
function StoreStateProvider({ children }) {
	const [cart, setCart] = import_react.useState([]);
	const [wishlist, setWishlist] = import_react.useState([]);
	const [hydrated, setHydrated] = import_react.useState(false);
	import_react.useEffect(() => {
		try {
			const rawCart = localStorage.getItem(CART_KEY);
			const rawWish = localStorage.getItem(WISHLIST_KEY);
			if (rawCart) setCart(JSON.parse(rawCart));
			if (rawWish) setWishlist(JSON.parse(rawWish));
		} catch {}
		setHydrated(true);
	}, []);
	import_react.useEffect(() => {
		if (!hydrated) return;
		try {
			localStorage.setItem(CART_KEY, JSON.stringify(cart));
		} catch {}
	}, [cart, hydrated]);
	import_react.useEffect(() => {
		if (!hydrated) return;
		try {
			localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
		} catch {}
	}, [wishlist, hydrated]);
	const addToCart = import_react.useCallback((product, quantity = 1) => {
		if (product.stock_quantity <= 0) {
			toast.error("This item is currently out of stock.");
			return;
		}
		setCart((prev) => {
			const existing = prev.find((i) => i.product.id === product.id);
			if (existing) {
				const nextQty = Math.min(product.stock_quantity, existing.quantity + quantity);
				return prev.map((i) => i.product.id === product.id ? {
					...i,
					quantity: nextQty
				} : i);
			}
			return [...prev, {
				product,
				quantity: Math.min(product.stock_quantity, Math.max(1, quantity))
			}];
		});
		toast.success(`Added ${product.name} to cart`);
	}, []);
	const updateCartQty = import_react.useCallback((productId, quantity) => {
		setCart((prev) => {
			if (quantity <= 0) return prev.filter((i) => i.product.id !== productId);
			return prev.map((i) => i.product.id === productId ? {
				...i,
				quantity: Math.min(i.product.stock_quantity || 1, quantity)
			} : i);
		});
	}, []);
	const removeFromCart = import_react.useCallback((productId) => {
		setCart((prev) => prev.filter((i) => i.product.id !== productId));
	}, []);
	const clearCart = import_react.useCallback(() => {
		setCart([]);
	}, []);
	const toggleWishlist = import_react.useCallback((product) => {
		setWishlist((prev) => {
			if (prev.some((p) => p.id === product.id)) {
				toast("Removed from wishlist");
				return prev.filter((p) => p.id !== product.id);
			}
			toast.success("Saved to wishlist");
			return [...prev, product];
		});
	}, []);
	const isWishlisted = import_react.useCallback((productId) => wishlist.some((p) => p.id === productId), [wishlist]);
	const cartCount = import_react.useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
	const wishlistCount = wishlist.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreStateContext.Provider, {
		value: {
			cart,
			cartHydrated: hydrated,
			wishlist,
			cartCount,
			wishlistCount,
			addToCart,
			updateCartQty,
			removeFromCart,
			clearCart,
			toggleWishlist,
			isWishlisted
		},
		children
	});
}
function useStoreState() {
	const ctx = import_react.useContext(StoreStateContext);
	if (!ctx) throw new Error("useStoreState must be used inside StoreStateProvider");
	return ctx;
}
//#endregion
export { useStoreState as n, StoreStateProvider as t };
