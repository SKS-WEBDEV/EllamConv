const COOKIE_NAME = '__ezconv_verified';

function hasVerifiedCookie(headers: Headers): boolean {
  const cookie = headers.get('cookie');
  if (!cookie) {
    return false;
  }
  return cookie.split('; ').some((c) => c.startsWith(`${COOKIE_NAME}=1`));
}

export function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Always allow the challenge page and the verify API (no cookie gate)
  if (pathname === '/challenge' || pathname.startsWith('/api/')) {
    return undefined;
  }

  // Redirect to challenge if not verified
  if (!hasVerifiedCookie(request.headers)) {
    return Response.redirect(new URL('/challenge', url));
  }

  // Allow the request to continue to the destination
  return undefined;
}

export const config = {
  matcher: ['/((?!_next|api|challenge|.*\\..*).*)'],
};
