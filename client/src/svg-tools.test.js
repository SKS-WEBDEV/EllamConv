import { describe, expect, it } from "vitest";
import { rasterizeSvg, sanitizeSvg } from "./svg-tools.js";

describe("svg-tools", () => {
	describe("sanitizeSvg", () => {
		it("removes script tags", () => {
			const svg = "<svg><script>alert(1)</script><rect/></svg>";
			const result = sanitizeSvg(svg);
			expect(result).not.toContain("script");
			expect(result).toContain("rect");
		});

		it("removes external image references (xlink:href)", () => {
			const svg = '<svg><image xlink:href="http://evil.com/img.png"/></svg>';
			const result = sanitizeSvg(svg);
			expect(result).not.toContain("evil.com");
		});

		it("removes href attributes pointing to http", () => {
			const svg = '<svg><a href="http://evil.com"><rect/></a></svg>';
			const result = sanitizeSvg(svg);
			expect(result).not.toContain("evil.com");
		});

		it("keeps inline SVG content", () => {
			const svg = '<svg width="100" height="100"><circle cx="50" cy="50" r="40"/></svg>';
			const result = sanitizeSvg(svg);
			expect(result).toContain("circle");
			expect(result).toContain('width="100"');
		});
	});

	describe("rasterizeSvg", () => {
		it("rasterizes a simple SVG to a data URL", async () => {
			const svg =
				'<svg width="10" height="10" xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" fill="red"/></svg>';
			const result = await rasterizeSvg(svg, 10, 10);
			expect(result).toStartWith("data:image/");
		});

		it("throws on empty SVG", async () => {
			await expect(rasterizeSvg("", 10, 10)).rejects.toThrow();
		});
	});
});
