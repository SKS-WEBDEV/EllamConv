import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const COOKIE_NAME = "__ezconv_verified";

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Always allow the challenge page and the verify API (no cookie gate)
	if (pathname === "/challenge" || pathname.startsWith("/api/")) {
		return NextResponse.next();
	}

	// Check for the HttpOnly verification cookie
	const cookie = request.cookies.get(COOKIE_NAME);
	if (!cookie || cookie.value !== "1") {
		const url = request.nextUrl.clone();
		url.pathname = "/challenge";
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!_next|api|challenge|.*\\..*).*)"],
};
