import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const COOKIE_NAME = '__ezconv_verified';

function hasVerifiedCookie(request: NextRequest): boolean {
  const cookie = request.cookies.get(COOKIE_NAME);
  return cookie?.value === '1';
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Always allow the challenge page and the verify API (no cookie gate)
  if (pathname === '/challenge' || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Redirect to challenge if not verified
  if (!hasVerifiedCookie(request)) {
    return NextResponse.redirect(new URL('/challenge', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|challenge|.*\\..*).*)'],
};
