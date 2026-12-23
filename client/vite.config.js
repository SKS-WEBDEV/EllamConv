import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()],
	root: import.meta.dirname,
	build: {
		outDir: "dist",
		emptyOutDir: true,
	},
	server: {
		port: 3000,
		host: true,
	},
});
