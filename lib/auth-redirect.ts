import type { Role } from "@/lib/types";

export function getDashboardPath(user: unknown): string | null {
  if (typeof user !== "object" || user === null || !("role" in user)) {
    return null;
  }

  const role = user.role as Role;
  if (role === "customer" || role === "vendor" || role === "admin") {
    return `/dashboard/${role}`;
  }

  return null;
}

/** Where to go after signing in. Only same-site paths are accepted. */
export function getReturnPath(search: string) {
  const target = new URLSearchParams(search).get("redirect");
  return target && /^\/(?![\/\\])/.test(target) ? target : "/dashboard";
}
