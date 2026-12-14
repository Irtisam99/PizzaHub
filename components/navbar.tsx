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
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig, motion } from "motion/react";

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

  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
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
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 shadow-sm shadow-foreground/5 backdrop-blur-xl">
      {/* Equal side columns keep the links exactly in the middle. */}
      <div className="mx-auto grid h-18 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 justify-self-start text-xl font-bold tracking-tight text-foreground"
          aria-label="PizzaHub home"
        >
          <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-chart-2 text-white shadow-md shadow-primary/30 transition-transform duration-300 group-hover:-rotate-12">
            <Pizza className="size-6" aria-hidden="true" />
          </span>
          <span>
            Pizza<span className="text-primary">Hub</span>
          </span>
        </Link>

        <MotionConfig reducedMotion="user">
          <nav className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/80 p-1 shadow-sm lg:flex" aria-label="Main navigation">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${active ? "text-primary-foreground" : "text-muted-foreground hover:text-primary"}`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary shadow-sm shadow-primary/40"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </MotionConfig>

        <div className="hidden items-center gap-3 justify-self-end lg:flex">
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
                  <span className="hidden max-w-28 truncate text-sm font-medium xl:inline">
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

        <div className="flex items-center gap-2 justify-self-end lg:hidden">
          <ThemeToggle />
          <Button
          variant="outline"
          size="icon"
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
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="animate-page-in border-t border-border bg-background px-4 py-4 lg:hidden"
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
