import { describe, expect, it } from "vitest";
import { zipCollisionFreeName, zipEntries, zipExtractSelection } from "./zip-tools.js";

describe("zip-tools", () => {
	describe("zipCollisionFreeName", () => {
		it("returns the name unchanged when no collision", () => {
			expect(zipCollisionFreeName("file.txt", [])).toBe("file.txt");
		});

		it("appends a suffix when name collides", () => {
			expect(zipCollisionFreeName("file.txt", ["file.txt"])).toBe("file (1).txt");
		});

		it("increments suffix for multiple collisions", () => {
			expect(zipCollisionFreeName("file.txt", ["file.txt", "file (1).txt"])).toBe("file (2).txt");
		});

		it("handles files without extension", () => {
			expect(zipCollisionFreeName("README", ["README"])).toBe("README (1)");
		});
	});

	describe("zipEntries", () => {
		it("lists entry names from a ZIP buffer", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			zip.file("a.txt", "hello");
			zip.file("b.txt", "world");
			const buffer = await zip.generateAsync({ type: "uint8array" });
			const entries = await zipEntries(buffer);
			expect(entries).toContain("a.txt");
			expect(entries).toContain("b.txt");
		});
	});

	describe("zipExtractSelection", () => {
		it("extracts selected entries as a new ZIP", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			zip.file("a.txt", "hello");
			zip.file("b.txt", "world");
			zip.file("c.txt", "ignore");
			const buffer = await zip.generateAsync({ type: "uint8array" });
			const { buffer: out } = await zipExtractSelection(buffer, ["a.txt", "c.txt"]);
			const outZip = await JSZip.loadAsync(out);
			expect(Object.keys(outZip.files)).toContain("a.txt");
			expect(Object.keys(outZip.files)).toContain("c.txt");
			expect(Object.keys(outZip.files)).not.toContain("b.txt");
		});

		it("enforces entry limit", async () => {
			const JSZip = (await import("jszip")).default;
			const zip = new JSZip();
			for (let i = 0; i < 210; i++) {
				zip.file(`f${i}.txt`, "x");
			}
			const buffer = await zip.generateAsync({ type: "uint8array" });
			await expect(
				zipExtractSelection(
					buffer,
					Array.from({ length: 210 }, (_, i) => `f${i}.txt`),
				),
			).rejects.toThrow("entry limit");
		});
	});
});
