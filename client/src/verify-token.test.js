import { describe, expect, it } from "vitest";
import { createToken, isValidToken, readCookie, COOKIE_NAME } from "../../lib/verify-token.js";

describe("verification cookie", () => {
	it("accepts its own token", async () => {
		expect(await isValidToken(await createToken("secret"), "secret")).toBe(true);
	});

	it("rejects forged, tampered and expired tokens", async () => {
		const token = await createToken("secret", 0);
		expect(await isValidToken("1", "secret")).toBe(false);
		expect(await isValidToken(await createToken("other"), "secret")).toBe(false);
		expect(await isValidToken(token.replace(/^\d+/, "9999999999"), "secret", 0)).toBe(false);
		expect(await isValidToken(token, "secret")).toBe(false);
	});

	it("reads the cookie from a header", () => {
		expect(readCookie(`a=1; ${COOKIE_NAME}=abc.def; b=2`)).toBe("abc.def");
		expect(readCookie(null)).toBe("");
	});
});
