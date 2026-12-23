import { describe, expect, it } from "vitest";
import { pdfCompressionPlan } from "./pdf-compression.js";

describe("pdf-compression", () => {
	it("best-effort plan keeps content (no rasterization)", () => {
		const plan = pdfCompressionPlan("best-effort", 1000);
		expect(plan.mode).toBe("best-effort");
		expect(plan.rasterize).toBe(false);
	});

	it("balanced plan rasterizes at moderate DPI", () => {
		const plan = pdfCompressionPlan("balanced", 1000);
		expect(plan.mode).toBe("balanced");
		expect(plan.rasterize).toBe(true);
		expect(plan.dpi).toBe(150);
	});

	it("best-compression plan rasterizes at low DPI", () => {
		const plan = pdfCompressionPlan("best-compression", 1000);
		expect(plan.mode).toBe("best-compression");
		expect(plan.rasterize).toBe(true);
		expect(plan.dpi).toBe(96);
	});

	it("percentage plan computes target bytes", () => {
		const plan = pdfCompressionPlan("percentage", 1000, { reduction: 50 });
		expect(plan.mode).toBe("percentage");
		expect(plan.targetBytes).toBe(500);
	});

	it("size plan computes target bytes", () => {
		const plan = pdfCompressionPlan("size", 1000, { targetMB: 1 });
		expect(plan.mode).toBe("size");
		expect(plan.targetBytes).toBe(1024 * 1024);
	});

	it("rejects unknown mode", () => {
		expect(() => pdfCompressionPlan("bogus", 1000)).toThrow("unknown mode");
	});
});
