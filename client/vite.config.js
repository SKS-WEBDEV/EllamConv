import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";

// The Turnstile site key is public. This fallback keeps existing deploys working.
const DEFAULT_SITEKEY = "0x4AAAAAAG9t27nCG4vCqRgV";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, resolve(import.meta.dirname, ".."), "NEXT_PUBLIC_");
	const siteKey = env.NEXT_PUBLIC_CLOUDFLARE_SITEKEY || DEFAULT_SITEKEY;

	return {
		plugins: [
			react(),
			{
				name: "turnstile-sitekey",
				transformIndexHtml: (html) => html.replaceAll("%TURNSTILE_SITEKEY%", siteKey),
			},
		],
		root: import.meta.dirname,
		// @ffmpeg/ffmpeg starts its own module worker; pre-bundling breaks its path.
		optimizeDeps: { exclude: ["@ffmpeg/ffmpeg"] },
		worker: { format: "es" },
		build: {
			outDir: "dist",
			emptyOutDir: true,
			rollupOptions: {
				input: {
					main: resolve(import.meta.dirname, "index.html"),
					challenge: resolve(import.meta.dirname, "challenge.html"),
				},
			},
		},
		server: { port: 3000, host: true },
	};
});
