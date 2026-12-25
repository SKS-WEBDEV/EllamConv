export default async function handler(req, res) {
	// Only POST allowed
	if (req.method !== "POST") {
		res.setHeader("Allow", "POST");
		return res.status(405).json({ error: "method not allowed" });
	}

	const secret = process.env.CF_TURNSTILE_SECRET;
	if (!secret) {
		// Log full details server-side only; never leak to client
		console.error("[verify-turnstile] CF_TURNSTILE_SECRET is not configured");
		return res.status(500).json({ error: "verification service unavailable" });
	}

	let body;
	try {
		body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
	} catch {
		return res.status(400).json({ error: "invalid request body" });
	}

	const { token } = body;
	if (!token || typeof token !== "string") {
		return res.status(400).json({ error: "missing token" });
	}

	// Verify with Cloudflare Turnstile
	const formData = new URLSearchParams();
	formData.append("secret", secret);
	formData.append("response", token);

	let verifyRes;
	try {
		verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
			method: "POST",
			body: formData,
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
		});
	} catch (err) {
		console.error("[verify-turnstile] siteverify request failed:", err);
		return res.status(500).json({ error: "verification service unavailable" });
	}

	let verifyJson;
	try {
		verifyJson = await verifyRes.json();
	} catch {
		console.error("[verify-turnstile] siteverify returned non-JSON");
		return res.status(500).json({ error: "verification service unavailable" });
	}

	if (!verifyJson.success) {
		// Log the error codes server-side for debugging, return generic to client
		console.error("[verify-turnstile] siteverify failed:", verifyJson["error-codes"]);
		return res.status(401).json({ error: "verification failed" });
	}

	// Verification succeeded — set client-readable verification cookie (7 days)
	const maxAge = 604800;
	const isSecure =
		process.env.NODE_ENV === "production" || req.headers["x-forwarded-proto"] === "https";
	const cookieValue = [
		`__ezconv_verified=1`,
		`SameSite=Strict`,
		`Path=/`,
		`Max-Age=${maxAge}`,
		isSecure ? "Secure" : "",
	]
		.filter(Boolean)
		.join("; ");

	res.setHeader("Set-Cookie", cookieValue);
	return res.status(200).json({ success: true });
}
