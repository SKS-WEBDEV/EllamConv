// Signed, expiring verification cookie. Uses Web Crypto so it runs in both
// Node (API route) and the Edge runtime (middleware).
export const COOKIE_NAME = "__ezconv_verified";
export const MAX_AGE_SECONDS = 604800; // 7 days

const encoder = new TextEncoder();

async function hmac(value, secret) {
	const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
		"sign",
	]);
	const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(`gate:${value}`));
	return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createToken(secret, now = Date.now()) {
	const expires = Math.floor(now / 1000) + MAX_AGE_SECONDS;
	return `${expires}.${await hmac(expires, secret)}`;
}

export async function isValidToken(token, secret, now = Date.now()) {
	if (!token || !secret) return false;
	const [expires, signature] = token.split(".");
	if (!/^\d+$/.test(expires) || !signature || Number(expires) * 1000 <= now) return false;
	const expected = await hmac(expires, secret);
	if (expected.length !== signature.length) return false;
	let diff = 0;
	for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
	return diff === 0;
}

export function readCookie(header) {
	const match = (header || "").match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]*)`));
	return match ? match[1] : "";
}
