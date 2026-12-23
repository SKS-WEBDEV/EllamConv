import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		environment: "happy-dom",
		globals: true,
		setupFiles: ["./src/setupTests.js"],
		include: ["src/**/*.test.{js,jsx}"],
	},
});
