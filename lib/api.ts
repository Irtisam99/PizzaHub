import { authClient } from "@/lib/auth-client";

const API_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

type Options = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  /** Set to false for public endpoints. */
  auth?: boolean;
};

/** Calls the Express API, attaching a fresh JWT for private endpoints. */
export async function api<T>(path: string, { method = "GET", body, auth = true }: Options = {}) {
  const headers = new Headers();
  if (auth) {
    const { data } = await authClient.token();
    if (!data?.token) throw new ApiError(401, "Please sign in to continue.");
    headers.set("Authorization", `Bearer ${data.token}`);
  }

  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: isForm ? body : body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "We could not reach the server. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, data?.message ?? "Something went wrong.");
  }
  return data as T;
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}
