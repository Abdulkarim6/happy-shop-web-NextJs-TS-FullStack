import "server-only";
import { auth } from "@/auth";

export async function requireAdmin() {
  const session = await auth();
  const role = session?.user?.role;

  // NOTE: Check `demoAdmin` inside the 'try' block of write/mutation actions (Add, Edit, Delete) to restrict changes;
  // no need to check in Read/GET functions.
  if (role === "demoAdmin") {
    return { demoAdmin: true, mainAdmin: false };
  }

  // NOTE: Throws 'FORBIDDEN' for non-admin or unauthenticated users; handle this inside the 'catch' block.
  if (role !== "admin") {
    throw new Error("FORBIDDEN");
  }

  // NOTE: Grants full Read and Write access to the main admin without needing extra checks.
  return { demoAdmin: false, mainAdmin: true };
}

export async function requireLogin() {
  const session = await auth();
  if (!session?.user?.email) throw new Error("UNAUTHORIZED");
  return session;
}
