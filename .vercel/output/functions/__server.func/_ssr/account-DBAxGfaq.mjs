import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as getMyAccount } from "./auth.functions-DQxAMCHf.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-DBAxGfaq.js
var accountQueryOptions = queryOptions({
	queryKey: ["my-account"],
	queryFn: () => getMyAccount(),
	staleTime: 3e4
});
var $$splitComponentImporter = () => import("./account-CWkwPPEM.mjs");
var Route = createFileRoute("/_authenticated/account")({
	loader: ({ context }) => context.queryClient.ensureQueryData(accountQueryOptions),
	head: () => ({ meta: [
		{ title: "My Account – GAJANANA" },
		{
			name: "description",
			content: "Manage your GAJANANA customer profile and account session."
		},
		{
			property: "og:title",
			content: "My Account – GAJANANA"
		},
		{
			property: "og:description",
			content: "Your GAJANANA customer profile and account shortcuts."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex, nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { accountQueryOptions as n, Route as t };
