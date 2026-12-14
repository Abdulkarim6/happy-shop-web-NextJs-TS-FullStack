import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;
  const { pathname, search, origin } = req.nextUrl;

  const isAdminRoute = pathname.startsWith("/dashboard");

  if (!isLoggedIn && isAdminRoute) {
    const callbackUrl = encodeURIComponent(pathname + search);
    return NextResponse.redirect(
      new URL(`/account/auth?mode=login&callbackUrl=${callbackUrl}`, origin)
    );
  }

  if (isLoggedIn && isAdminRoute && role !== "admin" && role !== "demoAdmin") {
    return NextResponse.redirect(new URL("/", origin));
  }

  return NextResponse.next();
});

export const config = {
  runtime:"nodejs",
  matcher: ["/dashboard/:path*"],
};
