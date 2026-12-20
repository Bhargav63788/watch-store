import { queryOptions } from "@tanstack/react-query";
import { getAdminOverview } from "@/lib/admin.functions";
import { getAdminOrders, getPendingAdminOrders } from "@/lib/orders.functions";
import { getDemoOrders, getPendingDemoOrders } from "@/lib/demo-orders";
import { isAdminDemoMode } from "@/lib/admin-demo-mode";

type AdminOverview = Awaited<ReturnType<typeof getAdminOverview>>;

const demoAdminOverview: AdminOverview = {
  email: "Admin (local demo)",
  isOwner: true,
  products: [],
  customers: [],
};

export const adminOverviewOptions = queryOptions({
  queryKey: ["admin", "overview"],
  queryFn: () => (isAdminDemoMode ? demoAdminOverview : getAdminOverview()),
  staleTime: 0,
  retry: false,
});

export const adminOrdersOptions = queryOptions({
  queryKey: ["admin", "orders"],
  queryFn: () => (isAdminDemoMode ? getDemoOrders() : getAdminOrders()),
  staleTime: 0,
  retry: false,
});

export const pendingAdminOrdersOptions = queryOptions({
  queryKey: ["admin", "pending-orders"],
  queryFn: () => (isAdminDemoMode ? getPendingDemoOrders() : getPendingAdminOrders()),
  staleTime: 0,
  retry: false,
});
