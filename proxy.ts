import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // ADMIN REDIRECTION
  if (pathname === "/admin" && token?.role === "admin")
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  if (pathname.startsWith("/admin/dashboard") && token?.role !== "admin")
    return NextResponse.redirect(new URL("/admin", req.url));

  // SELLER REDIRECTION
  if (pathname === "/seller" && token?.role === "seller")
    return NextResponse.redirect(new URL("/seller/dashboard", req.url));
  if (pathname.startsWith("/seller/dashboard") && token?.role !== "seller")
    return NextResponse.redirect(new URL("/seller", req.url));

  const authPages = ["/login", "/register"];
  if (authPages.includes(pathname) && token?.role === "user")
    return NextResponse.redirect(new URL("/", req.url));

  const protectedUserRoutes = ["/profile", "/address", "/cart", "/checkout"];
  if (protectedUserRoutes.some((route) => pathname.startsWith(route))) {
    if (!token || token.role !== "user") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/seller/:path*",
    "/login",
    "/register",
    "/profile/:path*",
    "/address/:path*",
    "/cart/:path*",
    "/checkout/:path*",
  ],
};
