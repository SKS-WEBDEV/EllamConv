import { describe, expect, it } from "vitest";
import { archiveExtractFile, archivePreview, archiveValidateLimits } from "./archive.js";

describe("archive", () => {
	describe("archiveValidateLimits", () => {
		it("accepts a small ZIP", () => {
			const result = archiveValidateLimits(1000, 1000, 5);
			expect(result.ok).toBe(true);
		});

		it("rejects oversized input", () => {
			const result = archiveValidateLimits(90 * 1024 * 1024, 1000, 5);
			expect(result.ok).toBe(false);
			expect(result.error).toContain("80 MB");
		});

		it("rejects oversized expanded total", () => {
			const result = archiveValidateLimits(1000, 250 * 1024 * 1024, 5);
			expect(result.ok).toBe(false);
			expect(result.error).toContain("200 MB");
		});

		it("rejects too many entries", () => {
			const result = archiveValidateLimits(1000, 1000, 250);
			expect(result.ok).toBe(false);
			expect(result.error).toContain("200 entries");
		});
	});

	describe("archivePreview", () => {
		it("lists files with sizes", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			zip.file("a.txt", "hello");
			zip.file("b.txt", "world");
			const buffer = await zip.generateAsync({ type: "uint8array" });
			const preview = await archivePreview(buffer);
			expect(preview.files).toHaveLength(2);
			expect(preview.files[0].name).toBe("a.txt");
		});
	});

	describe("archiveExtractFile", () => {
		it("extracts a single file", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			zip.file("a.txt", "hello content");
			const buffer = await zip.generateAsync({ type: "uint8array" });
			const { content, name } = await archiveExtractFile(buffer, "a.txt");
			expect(name).toBe("a.txt");
			expect(new TextDecoder().decode(content)).toBe("hello content");
		});

		it("throws for missing file", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			zip.file("a.txt", "hello");
			const buffer = await zip.generateAsync({ type: "uint8array" });
			await expect(archiveExtractFile(buffer, "missing.txt")).rejects.toThrow();
		});
	});
});
