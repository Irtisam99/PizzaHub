export function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`;
}

// Delivery dates are plain YYYY-MM-DD values, so format them in UTC to avoid shifting a day.
export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(value.length === 10 ? { timeZone: "UTC" } : {}),
  });
}

export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
