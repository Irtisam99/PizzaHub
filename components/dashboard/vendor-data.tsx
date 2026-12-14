"use client";

import { createContext, useContext, type ReactNode } from "react";

export const menuCategories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type MenuStatus = "approved" | "pending" | "rejected";
export type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled";

export type VendorMenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  location: string;
  imageName: string;
  status: MenuStatus;
  available: boolean;
};

export type MenuItemDraft = Omit<VendorMenuItem, "id" | "status" | "available">;

export type VendorOrder = {
  id: string;
  customer: string;
  initials: string;
  item: string;
  deliveryDate: string;
  address: string;
  message: string;
  requestedAt: string;
  status: OrderStatus;
};

type VendorDashboardContextValue = {
  menuItems: VendorMenuItem[];
  orders: VendorOrder[];
  activeItems: number;
};

const VendorDashboardContext =
  createContext<VendorDashboardContextValue | null>(null);

export function VendorDashboardProvider({
  children,
  menuItems = [],
  orders = [],
}: {
  children: ReactNode;
  menuItems?: VendorMenuItem[];
  orders?: VendorOrder[];
}) {
  const activeItems = menuItems.filter(
    (item) => item.status === "approved" && item.available,
  ).length;

  return (
    <VendorDashboardContext.Provider
      value={{
        menuItems,
        orders,
        activeItems,
      }}
    >
      {children}
    </VendorDashboardContext.Provider>
  );
}

export function useVendorDashboard() {
  const context = useContext(VendorDashboardContext);
  if (!context) {
    throw new Error(
      "useVendorDashboard must be used within a VendorDashboardProvider.",
    );
  }
  return context;
}
