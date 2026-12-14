import { auth, ensureDatabase } from "@/lib/auth"; // path to your auth file
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

export async function GET(request: Request) {
  await ensureDatabase();
  return handlers.GET(request);
}

export async function POST(request: Request) {
  await ensureDatabase();
  return handlers.POST(request);
}
