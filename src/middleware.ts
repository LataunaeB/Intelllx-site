import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {

  const pathname = request.nextUrl.pathname;

  if (pathname === "/api/contact") {
    return NextResponse.next();
  }

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Service temporarily unavailable." },
      { status: 403 }
    );
  }

  if (request.nextUrl.pathname === "/") {
    return NextResponse.next();
  }

  return NextResponse.redirect(
    new URL("/", request.url),
    307
  );
}

export const config = {
  matcher: [
    "/api/:path*",
    "/about/:path*",
    "/services/:path*",
    "/pricing/:path*",
    "/contact/:path*",
    "/book/:path*",
    "/faq/:path*",
    "/how-we-build/:path*",
    "/industries/:path*",
    "/process/:path*",
    "/resources/:path*",
    "/stylists/:path*",
    "/thanks/:path*"
  ],
};
