import { describe, expect, it } from "vitest";
import { compressionModes, compressionTarget } from "./compression.js";

describe("compression", () => {
	describe("compressionModes", () => {
		it("defines the standard modes", () => {
			expect(compressionModes).toContain("best-effort");
			expect(compressionModes).toContain("balanced");
			expect(compressionModes).toContain("best-compression");
			expect(compressionModes).toContain("percentage");
			expect(compressionModes).toContain("size");
		});
	});

	describe("compressionTarget", () => {
		it("percentage mode returns target bytes", () => {
			const result = compressionTarget("percentage", { reduction: 50 }, 1000);
			expect(result.targetBytes).toBe(500);
			expect(result.mode).toBe("percentage");
		});

		it("size mode returns target bytes", () => {
			const result = compressionTarget("size", { targetMB: 2 }, 1000);
			expect(result.targetBytes).toBe(2 * 1024 * 1024);
		});

		it("best-effort/balanced/best-compression return no byte target", () => {
			for (const mode of ["best-effort", "balanced", "best-compression"]) {
				const result = compressionTarget(mode, {}, 1000);
				expect(result.targetBytes).toBeNull();
				expect(result.mode).toBe(mode);
			}
		});

		it("percentage rejects out-of-range reduction", () => {
			expect(() => compressionTarget("percentage", { reduction: 0 }, 1000)).toThrow(
				"reduction must be between 1 and 90",
			);
			expect(() => compressionTarget("percentage", { reduction: 91 }, 1000)).toThrow(
				"reduction must be between 1 and 90",
			);
		});

		it("size rejects non-positive targetMB", () => {
			expect(() => compressionTarget("size", { targetMB: 0 }, 1000)).toThrow(
				"targetMB must be positive",
			);
		});

		it("rejects unknown mode", () => {
			expect(() => compressionTarget("bogus", {}, 1000)).toThrow("unknown mode");
		});
	});
});
