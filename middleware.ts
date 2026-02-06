import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Get the origin of the request
  const origin = request.headers.get("origin") || "";

  // Define allowed origins
  const allowedOrigins = [
    "https://www.imetglobal.com",
    "https://imetglobal.com",
    "http://localhost:3000",
  ];

  // Check if the origin is allowed
  const isAllowedOrigin = allowedOrigins.includes(origin) || origin === "";

  // Get response headers
  const headers = new Headers(request.headers);

  // Set CORS headers
  headers.set("Access-Control-Allow-Credentials", "true");
  headers.set(
    "Access-Control-Allow-Origin",
    isAllowedOrigin ? origin : allowedOrigins[0]
  );
  headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight requests
  if (request.method === "OPTIONS") {
    return new NextResponse(null, { headers });
  }

  // Continue with the request
  const response = NextResponse.next();

  // Apply CORS headers to the response
  response.headers.set("Access-Control-Allow-Credentials", "true");
  response.headers.set(
    "Access-Control-Allow-Origin",
    isAllowedOrigin ? origin : allowedOrigins[0]
  );
  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  return response;
}

// Configure the middleware to run on API routes
export const config = {
  matcher: "/api/:path*",
};