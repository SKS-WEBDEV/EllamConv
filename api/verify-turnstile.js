export default async function handler(req, res) {
    // Only POST allowed
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({
            error: "method not allowed"
        });
    }

    // Get Cloudflare secret
    const secret = process.env.CF_TURNSTILE_SECRET;

    if (!secret) {
        console.error(
            "[verify-turnstile] CF_TURNSTILE_SECRET is missing"
        );

        return res.status(500).json({
            error: "verification service unavailable"
        });
    }

    // Handle Vercel's already-parsed request body
    let body;

    try {
        body = typeof req.body === "string"
            ? JSON.parse(req.body || "{}")
            : req.body || {};
    } catch {
        return res.status(400).json({
            error: "invalid request body"
        });
    }

    const { token } = body;

    if (!token || typeof token !== "string") {
        return res.status(400).json({
            error: "missing token"
        });
    }

    // Verify token with Cloudflare
    let verifyJson;

    try {
        const formData = new URLSearchParams();

        formData.append("secret", secret);
        formData.append("response", token);

        // Optional: include visitor IP
        const ip = req.headers["x-forwarded-for"]
            ?.split(",")[0]
            ?.trim();

        if (ip) {
            formData.append("remoteip", ip);
        }

        const verifyRes = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },
                body: formData
            }
        );

        verifyJson = await verifyRes.json();

    } catch (err) {
        console.error(
            "[verify-turnstile] Cloudflare request failed:",
            err
        );

        return res.status(500).json({
            error: "verification service unavailable"
        });
    }

    // Check verification result
    if (!verifyJson.success) {
        console.error("[Turnstile Debug]", {
            errors: verifyJson["error-codes"],
            hostname: verifyJson.hostname,
            success: verifyJson.success
        });
    
        return res.status(401).json({
            error: "verification failed",
            codes: verifyJson["error-codes"] || []
        });
    }

    // Verification successful: create cookie
    const maxAge = 604800;

    const cookie = [
        "__ezconv_verified=1",
        "HttpOnly",
        "SameSite=Strict",
        "Path=/",
        `Max-Age=${maxAge}`,
        "Secure"
    ].join("; ");

    res.setHeader("Set-Cookie", cookie);

    return res.status(200).json({
        success: true
    });
}
