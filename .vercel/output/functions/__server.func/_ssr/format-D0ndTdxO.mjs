//#region node_modules/.nitro/vite/services/ssr/assets/format-D0ndTdxO.js
function formatINR(amount) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(amount);
}
function getDiscountPercent(mrp, sellingPrice) {
	if (mrp <= 0 || sellingPrice >= mrp) return 0;
	return Math.round((mrp - sellingPrice) / mrp * 100);
}
//#endregion
export { getDiscountPercent as n, formatINR as t };
