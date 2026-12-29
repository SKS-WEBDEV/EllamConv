import react from "@vitejs/plugin-react";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";

// The Turnstile site key is public. This fallback keeps existing deploys working.
const DEFAULT_SITEKEY = "0x4AAAAAAG9t27nCG4vCqRgV";

// Lists the built files so the service worker and the offline download know what to cache.
function offlineFiles() {
	const dist = resolve(import.meta.dirname, "dist");
	const isEngine = (url) => /\/ffmpeg-core.*\.(wasm|js)$/.test(url);
	return {
		name: "offline-files",
		apply: "build",
		closeBundle() {
			const urls = [
				"/",
				"/manifest.json",
				"/icon.svg",
				"/icon-192.png",
				...readdirSync(resolve(dist, "assets")).map((name) => `/assets/${name}`),
			];
			const size = (url) => statSync(resolve(dist, url === "/" ? "index.html" : url.slice(1))).size;
			const app = ["/offline.json", ...urls.filter((url) => !isEngine(url))];
			const engine = urls.filter(isEngine);
			writeFileSync(
				resolve(dist, "offline.json"),
				JSON.stringify({ files: urls.map((url) => ({ url, size: size(url) })) }),
			);
			const sw = resolve(dist, "sw.js");
			writeFileSync(
				sw,
				readFileSync(sw, "utf8")
					.replace("self.__APP_FILES__", JSON.stringify(app))
					.replace("self.__ENGINE_FILES__", JSON.stringify(engine)),
			);
		},
	};
}

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, resolve(import.meta.dirname, ".."), "NEXT_PUBLIC_");
	const siteKey = env.NEXT_PUBLIC_CLOUDFLARE_SITEKEY || DEFAULT_SITEKEY;

	return {
		plugins: [
			react(),
			offlineFiles(),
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
