import "server-only";
import { auth } from "@/auth";

export async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "admin") throw new Error("FORBIDDEN");
  return session;
}

export async function requireLogin() {
  const session = await auth();
  if (!session?.user?.email) throw new Error("UNAUTHORIZED");
  return session;
}
