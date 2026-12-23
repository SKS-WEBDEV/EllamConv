import { describe, expect, it } from "vitest";
import { calculateCropBox, calculateFitDimensions } from "./image-tools.js";

describe("image-tools", () => {
	describe("calculateFitDimensions", () => {
		it("keeps small images unchanged (no upscaling)", () => {
			const result = calculateFitDimensions(100, 100, 500, 500);
			expect(result).toEqual({ width: 100, height: 100 });
		});

		it("fits width-constrained image", () => {
			const result = calculateFitDimensions(2000, 1000, 500, 500);
			expect(result.width).toBe(500);
			expect(result.height).toBe(250);
		});

		it("fits height-constrained image", () => {
			const result = calculateFitDimensions(1000, 2000, 500, 500);
			expect(result.width).toBe(250);
			expect(result.height).toBe(500);
		});

		it("fits exact max dimensions", () => {
			const result = calculateFitDimensions(1000, 1000, 500, 500);
			expect(result).toEqual({ width: 500, height: 500 });
		});

		it("rejects non-positive dimensions", () => {
			expect(() => calculateFitDimensions(-1, 100, 500, 500)).toThrow(
				"dimensions must be positive",
			);
			expect(() => calculateFitDimensions(100, 100, 0, 500)).toThrow("dimensions must be positive");
		});
	});

	describe("calculateCropBox", () => {
		it("returns the requested crop box when valid", () => {
			const result = calculateCropBox(1000, 1000, 100, 100, 200, 200);
			expect(result).toEqual({ x: 100, y: 100, width: 200, height: 200 });
		});

		it("clamps crop box to image bounds", () => {
			const result = calculateCropBox(1000, 1000, 900, 900, 200, 200);
			expect(result.x).toBe(800);
			expect(result.y).toBe(800);
			expect(result.width).toBe(200);
			expect(result.height).toBe(200);
		});

		it("rejects out-of-bounds origin", () => {
			expect(() => calculateCropBox(1000, 1000, 1000, 0, 100, 100)).toThrow(
				"crop origin out of bounds",
			);
		});
	});
});
