import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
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
