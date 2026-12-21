import { NextResponse, type NextRequest } from "next/server";
import { SUBSCRIPTION_COOKIE } from "./lib/subscription";

// Optimistic cookie check: subscribing is free and anonymous, so a forged cookie gains nothing.
export function proxy(request: NextRequest) {
  if (request.cookies.has(SUBSCRIPTION_COOKIE)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `${url.pathname}/paywall`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/articles/:slug",
};
