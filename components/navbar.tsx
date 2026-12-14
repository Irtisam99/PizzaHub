"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Pizza, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/shared/theme-toggle";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-redirect";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/browse-menu", label: "Browse Menu" },
];

const roleLinks = {
  customer: [{ href: "/dashboard/customer/orders", label: "My Orders" }],
  vendor: [
    { href: "/dashboard/vendor/menu-items", label: "My Menu" },
    { href: "/dashboard/vendor/orders", label: "Orders" },
  ],
  admin: [
    { href: "/dashboard/admin/users", label: "Manage Users" },
    { href: "/dashboard/admin/menu-items", label: "Manage Menu" },
  ],
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Navbar() {
  const { data: session, isPending, error: sessionError } = authClient.useSession();
  const user = session?.user ?? null;
  const dashboardPath = getDashboardPath(user);
  const links = [...publicLinks, ...(user ? (roleLinks[user.role as keyof typeof roleLinks] ?? []) : [])];
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  function closeMenu() {
    setMenuOpen(false);
  }
  const route = useRouter();
  async function handleLogout() {
    setLogoutError(null);

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setLogoutError("Unable to log out. Please try again.");
        return;
      }
      toast.add({
        title: "Logged out",
        description: "You have been successfully logged out.",
        type: "success",
      });
      route.push("/");
      route.refresh();
    } catch {
      setLogoutError("Unable to reach the authentication service. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
          aria-label="PizzaHub home"
        >
          <Pizza className="size-7 text-primary" aria-hidden="true" />
          <span>
            Pizza<span className="text-primary">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {!isPending && user ? (
            <>
              {dashboardPath && (
                <Link
                  href={dashboardPath}
                  className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary/10"
                >
                  Dashboard
                </Link>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      className="h-10 gap-2 rounded-full px-2 hover:bg-primary/10 aria-expanded:bg-primary/10"
                    />
                  }
                >
                  <Avatar>
                    <AvatarImage src={user.image ?? undefined} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <span className="max-w-32 truncate text-sm font-medium">
                    {user.name}
                  </span>
                  <ChevronDown className="size-4 text-muted-foreground" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  {dashboardPath && (
                    <DropdownMenuItem render={<Link href={dashboardPath} />}>
                      Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : !isPending ? (
            <>
              <Link
                href="/sign-in"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Sign Up
              </Link>
            </>
          ) : null}
        </div>

        <div className="ml-auto mr-2 md:hidden">
          <ThemeToggle />
        </div>
        <Button
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </Button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10"
              >
                {link.label}
              </Link>
            ))}

            {!isPending && user ? (
              <>
                {dashboardPath && (
                  <Link
                    href={dashboardPath}
                    onClick={closeMenu}
                    className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10"
                  >
                    Dashboard
                  </Link>
                )}
                <Link
                  href="/dashboard/profile"
                  onClick={closeMenu}
                  className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10"
                >
                  Profile Settings
                </Link>
                <div className="mt-2 flex items-center gap-3 border-t border-border px-3 pt-4">
                  <Avatar>
                    <AvatarImage src={user.image ?? undefined} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{user.name}</span>
                </div>
                <Button
                  variant="outline"
                  className="mt-3 w-full"
                  onClick={() => {
                    closeMenu();
                    void handleLogout();
                  }}
                >
                  Log Out
                </Button>
              </>
            ) : !isPending ? (
              <div className="mt-2 flex gap-3 border-t border-border pt-4">
                <Link
                  href="/sign-in"
                  onClick={closeMenu}
                  className="inline-flex h-9 flex-1 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={closeMenu}
                  className="inline-flex h-9 flex-1 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Sign Up
                </Link>
              </div>
            ) : null}
          </div>
        </nav>
      )}

      {(logoutError || sessionError) && (
        <p className="px-4 pb-2 text-center text-sm text-destructive" role="alert">
          {logoutError ?? "Unable to connect to the authentication service."}
        </p>
      )}
    </header>
  );
}
