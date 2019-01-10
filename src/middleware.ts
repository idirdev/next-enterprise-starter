import { NextRequest, NextResponse } from "next/server";

/**
 * Basic middleware for the enterprise starter.
 * Adds security headers and handles common patterns.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Security headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-DNS-Prefetch-Control", "on");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // Add request ID for tracing
  const requestId = crypto.randomUUID();
  response.headers.set("X-Request-Id", requestId);

  // Log API requests in development
  if (
    process.env.NODE_ENV === "development" &&
    request.nextUrl.pathname.startsWith("/api/")
  ) {
    console.log(
      `[${requestId.slice(0, 8)}] ${request.method} ${request.nextUrl.pathname}`
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
