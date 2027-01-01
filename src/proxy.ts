import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifyJwtToken } from "@/server/auth/jwt";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifyJwtToken(token);

  // /login, /signup -> if already signed in, send to role home
  if (pathname === "/login" || pathname === "/signup") {
    if (session) {
      const dest = session.role === "ADMIN" ? "/admin/orders" : "/account";
      return NextResponse.redirect(new URL(dest, request.url));
    }
    return NextResponse.next();
  }

  // /admin/** -> ADMIN only, else redirect /login?portal=admin
  if (pathname.startsWith("/admin")) {
    if (!session || session.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login?portal=admin", request.url));
    }
    return NextResponse.next();
  }

  // /account/** -> any signed-in user, else /login?next=<path>
  if (pathname.startsWith("/account")) {
    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname + search);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // /checkout -> CUSTOMER only, else /login?next=/checkout
  if (pathname.startsWith("/checkout")) {
    if (!session || session.role !== "CUSTOMER") {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", "/checkout");
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/checkout/:path*", "/login", "/signup"],
};
