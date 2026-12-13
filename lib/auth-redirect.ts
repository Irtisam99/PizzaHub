export function getDashboardPath(user: unknown): string | null {
  if (typeof user !== "object" || user === null || !("role" in user)) {
    return null;
  }

  const role = user.role;
  if (role === "customer" || role === "vendor" || role === "admin") {
    return `/dashboard/${role}`;
  }

  return null;
}
