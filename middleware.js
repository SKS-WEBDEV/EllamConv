import { isValidToken, readCookie } from "./lib/verify-token.js";

// Everything except the challenge page, the API and PWA metadata needs a valid cookie.
export const config = {
	matcher: "/((?!api/|challenge|manifest\\.json|icon[^/]*\\.(?:svg|png)|apple-touch-icon\\.png|sw\\.js).*)",
};

export default async function middleware(request) {
	const token = readCookie(request.headers.get("cookie"));
	if (await isValidToken(token, process.env.CF_TURNSTILE_SECRET)) return; // continue
	return new Response(null, {
		status: 307,
		headers: { Location: new URL("/challenge", request.url).href, "Cache-Control": "no-store" },
	});
}
