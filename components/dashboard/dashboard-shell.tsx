"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Plus,
  Pizza,
  ShoppingBasket,
  Store,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "@/components/shared/theme-toggle";
import { toast } from "@/components/ui/toast";

type DashboardRole = "vendor" | "customer" | "admin";

const profileLink = { label: "Profile settings", href: "/dashboard/profile", icon: UserRound };

const roleNavigation: Record<
  DashboardRole,
  { label: string; href: string; icon: typeof LayoutDashboard }[]
> = {
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    { label: "Add menu item", href: "/dashboard/vendor/menu-items/new", icon: Plus },
    { label: "My menu items", href: "/dashboard/vendor/menu-items", icon: Pizza },
    { label: "Customer orders", href: "/dashboard/vendor/orders", icon: ClipboardList },
    { label: "Subscription", href: "/dashboard/vendor/subscription", icon: CreditCard },
    profileLink,
  ],
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "My orders", href: "/dashboard/customer/orders", icon: ShoppingBasket },
    profileLink,
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage users", href: "/dashboard/admin/users", icon: Store },
    { label: "Manage menu", href: "/dashboard/admin/menu-items", icon: Pizza },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
    profileLink,
  ],
};

function isDashboardRole(value: unknown): value is DashboardRole {
  return value === "vendor" || value === "customer" || value === "admin";
}

type NavigationItem = (typeof roleNavigation)[DashboardRole][number];

function DashboardNavItem({
  item,
  active,
}: {
  item: NavigationItem;
  active: boolean;
}) {
  const { isMobile, setOpenMobile } = useSidebar();
  const Icon = item.icon;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link href={item.href} />}
        isActive={active}
        tooltip={item.label}
        onClick={() => {
          if (isMobile) setOpenMobile(false);
        }}
      >
        <Icon aria-hidden="true" />
        <span>{item.label}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const router = useRouter();

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.add({ title: "Unable to log out", description: "Please try again.", type: "error" });
      return;
    }
    toast.add({ title: "Logged out", type: "success" });
    router.push("/");
    router.refresh();
  }

  const routeRole = pathname.split("/")[2];
  const role: DashboardRole = isDashboardRole(session?.user?.role)
    ? session.user.role
    : isDashboardRole(routeRole)
      ? routeRole
      : "vendor";
  const navigation = roleNavigation[role];
  const name = session?.user?.name?.trim() ?? "";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || role.charAt(0).toUpperCase();

  return (
    <SidebarProvider className="min-h-svh bg-background">
      <Sidebar collapsible="icon" className="border-sidebar-border">
        <SidebarHeader className="px-4 pb-4 pt-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg px-1 py-1 text-lg font-bold tracking-tight text-foreground"
            aria-label="PizzaHub home"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Pizza className="size-5" aria-hidden="true" />
            </span>
            <span>
              Pizza<span className="text-primary">Hub</span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {role} workspace
              </span>
            </span>
          </Link>
        </SidebarHeader>

        <SidebarSeparator />

        <SidebarContent className="pt-2">
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigation.map((item) => {
                  const nestedMenuRoute =
                    item.href === "/dashboard/vendor/menu-items" &&
                    pathname.startsWith(`${item.href}/`) &&
                    pathname !== `${item.href}/new`;
                  const active = pathname === item.href || nestedMenuRoute;

                  return (
                    <DashboardNavItem
                      key={item.label}
                      item={item}
                      active={active}
                    />
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup className="mt-auto">
            <SidebarGroupLabel>Quick links</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link href="/" />}
                    tooltip="Visit PizzaHub"
                  >
                    <ArrowUpRight aria-hidden="true" />
                    <span>Visit PizzaHub</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="px-3 pb-4">
          {role === "vendor" && (
            <div className="rounded-xl border border-primary/15 bg-primary/[0.06] p-3 group-data-[collapsible=icon]:hidden">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ChartNoAxesCombined className="size-4 text-primary" />
                Grow with Premium
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Unlock unlimited active menu items and featured placement.
              </p>
              <Link
                href="/dashboard/vendor/subscription"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Explore plans <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          )}
            <div className="flex items-center gap-2 rounded-xl px-1 py-2">
              <Avatar className="size-9">
                <AvatarImage
                  src={session?.user?.image ?? undefined}
                  alt=""
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                {name && <p className="truncate text-sm font-medium">{name}</p>}
                <p className="text-xs capitalize text-muted-foreground">{role}</p>
              </div>
            </div>
          <Button variant="outline" size="sm" className="group-data-[collapsible=icon]:hidden" onClick={handleLogout}>
            <LogOut aria-hidden="true" /> Log out
          </Button>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border/70 bg-background/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger aria-label="Toggle dashboard sidebar" />
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {role.charAt(0).toUpperCase() + role.slice(1)} dashboard
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/" />}>
              View site <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </header>
        <div className="min-w-0 flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
