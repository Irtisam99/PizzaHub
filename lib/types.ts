export const menuCategories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type Role = "customer" | "vendor" | "admin";
export type MenuStatus = "pending" | "approved" | "rejected" | "inactive";
export type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled";

export type Vendor = {
  id: string;
  name: string;
  image: string | null;
  premium: boolean;
};

export type MenuItem = {
  id: string;
  vendorId: string;
  itemName: string;
  category: MenuCategory;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: MenuStatus;
  createdAt: string;
  vendor?: Vendor;
};

export type MenuPage = {
  items: MenuItem[];
  total: number;
  page: number;
  pages: number;
};

export type Order = {
  id: string;
  itemId: string;
  itemName: string;
  itemImage: string | null;
  itemRemoved: boolean;
  price: number;
  vendor: { id: string; name: string; email: string } | null;
  customer: { id: string; name: string; email: string; image: string | null } | null;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: OrderStatus;
  createdAt: string;
  respondedAt: string | null;
};

export type DailyOrders = { date: string; orders: number };

export type VendorStats = {
  totalItems: number;
  activeItems: number;
  itemsByStatus: Partial<Record<MenuStatus, number>>;
  ordersByStatus: Partial<Record<OrderStatus, number>>;
  daily: DailyOrders[];
};

export type CustomerStats = {
  totalOrders: number;
  ordersByStatus: Partial<Record<OrderStatus, number>>;
  daily: DailyOrders[];
};

export type AdminStats = {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalMenuItems: number;
  pendingMenuItems: number;
  totalTransactions: number;
  itemsByCategory: Partial<Record<MenuCategory, number>>;
  daily: DailyOrders[];
};

export type Subscription = {
  plan: "free" | "premium";
  expiresAt: string | null;
  cancelAtPeriodEnd: boolean;
  price: number;
  currency: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  businessName: string | null;
  isBlocked: boolean;
  subscriptionPlan: "free" | "premium";
  subscriptionExpiresAt: string | null;
  createdAt: string;
};

export type Transaction = {
  id: string;
  vendor: { name: string; email: string } | null;
  plan: string;
  amount: number;
  currency: string;
  status: "paid" | "failed" | "expired";
  stripeSessionId: string;
  createdAt: string;
};
