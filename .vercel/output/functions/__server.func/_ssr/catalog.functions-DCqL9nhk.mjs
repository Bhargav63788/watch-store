import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog.functions-DCqL9nhk.js
var watchesCategory = {
	id: "demo-category-watches",
	slug: "watches",
	name: "Watches",
	description: "Everyday and classic timepieces",
	image_url: "/images/watch-classic.jpg",
	display_order: 1
};
var sunglassesCategory = {
	id: "demo-category-sunglasses",
	slug: "sunglasses",
	name: "Sunglasses",
	description: "Frames for everyday wear",
	image_url: "/images/sunglasses-aviator.jpg",
	display_order: 2
};
var kitchenCategory = {
	id: "demo-category-home-kitchen",
	slug: "home-kitchen",
	name: "Home & Kitchen",
	description: "Cookware for your home",
	image_url: "/images/kitchen-pan.jpg",
	display_order: 3
};
var bagsCategory = {
	id: "demo-category-bags-travel",
	slug: "bags-travel",
	name: "Bags & Travel",
	description: "Bags for work and travel",
	image_url: "/images/bag-backpack.jpg",
	display_order: 4
};
var titanBrand = {
	id: "demo-brand-titan",
	slug: "titan",
	name: "Titan",
	category_id: watchesCategory.id,
	description: "Classic timepieces",
	display_order: 1
};
var fastrackBrand = {
	id: "demo-brand-fastrack",
	slug: "fastrack",
	name: "Fastrack",
	category_id: sunglassesCategory.id,
	description: "Everyday eyewear",
	display_order: 2
};
var prestigeBrand = {
	id: "demo-brand-prestige",
	slug: "prestige",
	name: "Prestige",
	category_id: kitchenCategory.id,
	description: "Home cookware",
	display_order: 3
};
var wildcraftBrand = {
	id: "demo-brand-wildcraft",
	slug: "wildcraft",
	name: "Wildcraft",
	category_id: bagsCategory.id,
	description: "Travel bags",
	display_order: 4
};
var entity = {
	id: "demo-entity",
	name: "Sri Gajanana Times",
	gstin: null
};
function product(details) {
	const { image, alt, ...productDetails } = details;
	return {
		...productDetails,
		entity,
		images: [{
			id: `${productDetails.id}-image`,
			image_url: image,
			alt_text: alt,
			display_order: 0
		}]
	};
}
product({
	id: "demo-product-watch",
	sku: "DEMO-WATCH-001",
	slug: "demo-classic-watch",
	name: "Classic Steel Watch",
	description: "A classic stainless-steel watch for everyday wear.",
	mrp: 5999,
	selling_price: 4499,
	stock_quantity: 10,
	specifications: {
		case: "Stainless steel",
		display: "Analog"
	},
	warranty_info: "Demo listing",
	is_bestseller: true,
	is_trending: true,
	is_new_arrival: true,
	is_featured: true,
	is_sample: true,
	brand: {
		id: titanBrand.id,
		slug: titanBrand.slug,
		name: titanBrand.name
	},
	category: {
		id: watchesCategory.id,
		slug: watchesCategory.slug,
		name: watchesCategory.name
	},
	image: "/images/watch-classic.jpg",
	alt: "Classic steel watch"
}), product({
	id: "demo-product-sunglasses",
	sku: "DEMO-SUN-001",
	slug: "demo-aviator-sunglasses",
	name: "Aviator Sunglasses",
	description: "Lightweight aviator sunglasses for a sunny day.",
	mrp: 2499,
	selling_price: 1799,
	stock_quantity: 12,
	specifications: {
		frame: "Metal",
		style: "Aviator"
	},
	warranty_info: "Demo listing",
	is_bestseller: true,
	is_trending: false,
	is_new_arrival: true,
	is_featured: true,
	is_sample: true,
	brand: {
		id: fastrackBrand.id,
		slug: fastrackBrand.slug,
		name: fastrackBrand.name
	},
	category: {
		id: sunglassesCategory.id,
		slug: sunglassesCategory.slug,
		name: sunglassesCategory.name
	},
	image: "/images/sunglasses-aviator.jpg",
	alt: "Aviator sunglasses"
}), product({
	id: "demo-product-cookware",
	sku: "DEMO-KIT-001",
	slug: "demo-cookware-set",
	name: "Everyday Cookware Set",
	description: "A versatile cookware set for a home kitchen.",
	mrp: 3999,
	selling_price: 2999,
	stock_quantity: 8,
	specifications: {
		pieces: "3",
		coating: "Non-stick"
	},
	warranty_info: "Demo listing",
	is_bestseller: false,
	is_trending: true,
	is_new_arrival: false,
	is_featured: true,
	is_sample: true,
	brand: {
		id: prestigeBrand.id,
		slug: prestigeBrand.slug,
		name: prestigeBrand.name
	},
	category: {
		id: kitchenCategory.id,
		slug: kitchenCategory.slug,
		name: kitchenCategory.name
	},
	image: "/images/kitchen-pan.jpg",
	alt: "Non-stick cookware"
}), product({
	id: "demo-product-backpack",
	sku: "DEMO-BAG-001",
	slug: "demo-travel-backpack",
	name: "Travel Daypack",
	description: "A practical daypack for short trips and everyday use.",
	mrp: 2999,
	selling_price: 2199,
	stock_quantity: 9,
	specifications: {
		capacity: "25 L",
		use: "Travel"
	},
	warranty_info: "Demo listing",
	is_bestseller: false,
	is_trending: true,
	is_new_arrival: true,
	is_featured: false,
	is_sample: true,
	brand: {
		id: wildcraftBrand.id,
		slug: wildcraftBrand.slug,
		name: wildcraftBrand.name
	},
	category: {
		id: bagsCategory.id,
		slug: bagsCategory.slug,
		name: bagsCategory.name
	},
	image: "/images/bag-backpack.jpg",
	alt: "Travel daypack"
});
function createPublicSupabase() {
	const url = process.env["SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
	return createClient(url, key, {
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		},
		global: { fetch: (input, init) => {
			const h = new Headers(init?.headers);
			if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
			h.set("apikey", key);
			return fetch(input, {
				...init,
				headers: h
			});
		} }
	});
}
var PRODUCT_SELECT = `
  id, sku, slug, name, description, mrp, selling_price, stock_quantity,
  specifications, warranty_info, is_bestseller, is_trending, is_new_arrival,
  is_featured, is_sample,
  brands!inner(id, slug, name),
  categories!inner(id, slug, name),
  legal_entities!inner(id, name, gstin),
  product_images(id, image_url, alt_text, display_order)
`;
function mapProduct(row) {
	const specs = row.specifications && typeof row.specifications === "object" && !Array.isArray(row.specifications) ? row.specifications : {};
	const images = Array.isArray(row.product_images) ? [...row.product_images].sort((a, b) => a.display_order - b.display_order) : [];
	return {
		id: row.id,
		sku: row.sku,
		slug: row.slug,
		name: row.name,
		description: row.description,
		mrp: row.mrp,
		selling_price: row.selling_price,
		stock_quantity: row.stock_quantity,
		specifications: specs,
		warranty_info: row.warranty_info,
		is_bestseller: row.is_bestseller,
		is_trending: row.is_trending,
		is_new_arrival: row.is_new_arrival,
		is_featured: row.is_featured,
		is_sample: row.is_sample,
		brand: row.brands,
		category: row.categories,
		entity: row.legal_entities,
		images
	};
}
var getHomeData_createServerFn_handler = createServerRpc({
	id: "0395ce149f8c11e403e553fb33fcd70df45ef2a810ba3345319ea163a63e1fa3",
	name: "getHomeData",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => getHomeData.__executeServer(opts));
var getHomeData = createServerFn({ method: "GET" }).handler(getHomeData_createServerFn_handler, async () => {
	const sb = createPublicSupabase();
	const [catRes, brandRes, bannerRes, prodRes] = await Promise.all([
		sb.from("categories").select("id, slug, name, description, image_url, display_order").eq("is_active", true).order("display_order"),
		sb.from("brands").select("id, slug, name, category_id, description, display_order").eq("is_active", true).order("display_order"),
		sb.from("banners").select("id, title, subtitle, cta_label, cta_href, image_url, placement, display_order").eq("is_active", true).order("display_order"),
		sb.from("products").select(PRODUCT_SELECT).eq("is_active", true).order("created_at", { ascending: false })
	]);
	if (catRes.error) throw new Error(catRes.error.message);
	if (brandRes.error) throw new Error(brandRes.error.message);
	if (bannerRes.error) throw new Error(bannerRes.error.message);
	if (prodRes.error) throw new Error(prodRes.error.message);
	return {
		categories: catRes.data ?? [],
		brands: brandRes.data ?? [],
		banners: bannerRes.data ?? [],
		products: (prodRes.data ?? []).map(mapProduct)
	};
});
var getCatalogByCategory_createServerFn_handler = createServerRpc({
	id: "a851b219c0dcb6ac8a752c87634278e250dd1779b22648ce6021a73fff6c8fb8",
	name: "getCatalogByCategory",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => getCatalogByCategory.__executeServer(opts));
var getCatalogByCategory = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(getCatalogByCategory_createServerFn_handler, async ({ data }) => {
	const sb = createPublicSupabase();
	const [catRes, brandsRes] = await Promise.all([sb.from("categories").select("id, slug, name, description, image_url, display_order").eq("slug", data.categorySlug).eq("is_active", true).maybeSingle(), sb.from("brands").select("id, slug, name, category_id, description, display_order").eq("is_active", true).order("display_order")]);
	if (catRes.error) throw new Error(catRes.error.message);
	if (!catRes.data) return {
		category: null,
		brands: [],
		products: []
	};
	const prodRes = await sb.from("products").select(PRODUCT_SELECT).eq("category_id", catRes.data.id).eq("is_active", true).order("created_at", { ascending: false });
	if (prodRes.error) throw new Error(prodRes.error.message);
	return {
		category: catRes.data,
		brands: brandsRes.data ?? [],
		products: (prodRes.data ?? []).map(mapProduct)
	};
});
var getCatalogByBrand_createServerFn_handler = createServerRpc({
	id: "6d48c8c6bd585e067f1fe5aac854f4632347f0d513e8ad7b7b5484f15d1a1e95",
	name: "getCatalogByBrand",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => getCatalogByBrand.__executeServer(opts));
var getCatalogByBrand = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(getCatalogByBrand_createServerFn_handler, async ({ data }) => {
	const sb = createPublicSupabase();
	const brandRes = await sb.from("brands").select("id, slug, name, category_id, description, display_order").eq("slug", data.brandSlug).eq("is_active", true).maybeSingle();
	if (brandRes.error) throw new Error(brandRes.error.message);
	if (!brandRes.data) return {
		brand: null,
		products: []
	};
	const prodRes = await sb.from("products").select(PRODUCT_SELECT).eq("brand_id", brandRes.data.id).eq("is_active", true).order("created_at", { ascending: false });
	if (prodRes.error) throw new Error(prodRes.error.message);
	return {
		brand: brandRes.data,
		products: (prodRes.data ?? []).map(mapProduct)
	};
});
var getProductBySlug_createServerFn_handler = createServerRpc({
	id: "338e414efdb61533c60e3c1671e7aea82e763a0409c4afad4a1f474e3d8c65ce",
	name: "getProductBySlug",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => getProductBySlug.__executeServer(opts));
var getProductBySlug = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(getProductBySlug_createServerFn_handler, async ({ data }) => {
	const sb = createPublicSupabase();
	const res = await sb.from("products").select(PRODUCT_SELECT).eq("slug", data.slug).eq("is_active", true).maybeSingle();
	if (res.error) throw new Error(res.error.message);
	if (!res.data) return {
		product: null,
		related: [],
		sameBrand: []
	};
	const product = mapProduct(res.data);
	const [relRes, brandRes] = await Promise.all([sb.from("products").select(PRODUCT_SELECT).eq("category_id", product.category.id).neq("id", product.id).eq("is_active", true).limit(4), sb.from("products").select(PRODUCT_SELECT).eq("brand_id", product.brand.id).neq("id", product.id).eq("is_active", true).limit(4)]);
	return {
		product,
		related: (relRes.data ?? []).map(mapProduct),
		sameBrand: (brandRes.data ?? []).map(mapProduct)
	};
});
var searchCatalog_createServerFn_handler = createServerRpc({
	id: "47feaf6198706239256bc65dde0ed38218ce34662c738113dbf161af496d28c1",
	name: "searchCatalog",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => searchCatalog.__executeServer(opts));
var searchCatalog = createServerFn({ method: "GET" }).inputValidator((input) => input).handler(searchCatalog_createServerFn_handler, async ({ data }) => {
	const sb = createPublicSupabase();
	const [prodRes, brandsRes, catsRes] = await Promise.all([
		sb.from("products").select(PRODUCT_SELECT).eq("is_active", true).order("created_at", { ascending: false }),
		sb.from("brands").select("id, slug, name, category_id, description, display_order").eq("is_active", true).order("display_order"),
		sb.from("categories").select("id, slug, name, description, image_url, display_order").eq("is_active", true).order("display_order")
	]);
	const all = (prodRes.data ?? []).map(mapProduct);
	const term = (data.q ?? "").trim().toLowerCase();
	return {
		products: term ? all.filter((p) => p.name.toLowerCase().includes(term) || p.brand.name.toLowerCase().includes(term) || p.category.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)) : all,
		brands: brandsRes.data ?? [],
		categories: catsRes.data ?? []
	};
});
//#endregion
export { getCatalogByBrand_createServerFn_handler, getCatalogByCategory_createServerFn_handler, getHomeData_createServerFn_handler, getProductBySlug_createServerFn_handler, searchCatalog_createServerFn_handler };
