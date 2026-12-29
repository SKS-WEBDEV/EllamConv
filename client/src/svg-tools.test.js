import { describe, expect, it, vi } from "vitest";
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
			// happy-dom does not load images or draw on canvas, so stand in for both
			vi.stubGlobal(
				"Image",
				class {
					set src(_) {
						queueMicrotask(() => this.onload());
					}
				},
			);
			vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ drawImage() {} });
			vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,AA==");
			const result = await rasterizeSvg("<svg></svg>", 10, 10);
			expect(result).toMatch(/^data:image\//);
			vi.unstubAllGlobals();
			vi.restoreAllMocks();
		});

		it("throws on empty SVG", async () => {
			await expect(rasterizeSvg("", 10, 10)).rejects.toThrow();
		});
	});
});
