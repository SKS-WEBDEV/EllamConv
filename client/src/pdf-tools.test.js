import { PDFDocument } from "pdf-lib";
import { beforeEach, describe, expect, it } from "vitest";
import { extractPages, mergePdfs } from "./pdf-tools.js";

async function makePdf(text = "hello") {
	const doc = await PDFDocument.create();
	const page = doc.addPage();
	page.drawText(text);
	return doc.save();
}

describe("pdf-tools", () => {
	let pdfA;
	let pdfB;

	beforeEach(async () => {
		pdfA = await makePdf("page A");
		pdfB = await makePdf("page B");
	});

	describe("mergePdfs", () => {
		it("merges two PDFs into one", async () => {
			const { buffer } = await mergePdfs([pdfA, pdfB]);
			const merged = await PDFDocument.load(buffer);
			expect(merged.getPageCount()).toBe(2);
		});

		it("returns a valid (loadable) PDF for empty input", async () => {
			const { buffer } = await mergePdfs([]);
			const merged = await PDFDocument.load(buffer);
			expect(merged.getPageCount()).toBeGreaterThanOrEqual(0);
		});
	});

	describe("extractPages", () => {
		it("extracts a single page by 1-based index", async () => {
			const { buffer } = await extractPages(pdfA, "1");
			const extracted = await PDFDocument.load(buffer);
			expect(extracted.getPageCount()).toBe(1);
		});

		it("extracts a range of pages", async () => {
			const { buffer } = await mergePdfs([pdfA, pdfB]);
			const { buffer: extracted } = await extractPages(buffer, "1-2");
			const doc = await PDFDocument.load(extracted);
			expect(doc.getPageCount()).toBe(2);
		});

		it("deduplicates overlapping selections", async () => {
			const { buffer } = await mergePdfs([pdfA, pdfB]);
			const { buffer: extracted } = await extractPages(buffer, "1,1-2");
			const doc = await PDFDocument.load(extracted);
			expect(doc.getPageCount()).toBe(2);
		});

		it("throws on out-of-range page", async () => {
			await expect(extractPages(pdfA, "5")).rejects.toThrow();
		});
	});
});
