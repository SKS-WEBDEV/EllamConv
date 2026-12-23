import { describe, expect, it } from "vitest";
import { formatSize } from "./format.js";

describe("formatSize", () => {
	it("formats 0 bytes", () => {
		expect(formatSize(0)).toBe("0 B");
	});

	it("formats bytes under 1 KB", () => {
		expect(formatSize(500)).toBe("500 B");
	});

	it("formats 1 KB exactly", () => {
		expect(formatSize(1024)).toBe("1 KB");
	});

	it("formats a non-round KB value with one decimal", () => {
		expect(formatSize(1536)).toBe("1.5 KB");
	});

	it("formats 1 MB exactly", () => {
		expect(formatSize(1048576)).toBe("1 MB");
	});

	it("formats 1 GB exactly", () => {
		expect(formatSize(1073741824)).toBe("1 GB");
	});

	it("throws on negative input", () => {
		expect(() => formatSize(-1)).toThrow("size must be non-negative");
	});
});
