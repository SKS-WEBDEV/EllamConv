import { PDFDocument } from "pdf-lib";

function parsePageRanges(rangeStr, totalPages) {
	if (!rangeStr || !rangeStr.trim()) {
		return [];
	}
	const pages = new Set();
	const parts = rangeStr.split(",");
	for (const part of parts) {
		const trimmed = part.trim();
		if (!trimmed) continue;
		const range = trimmed.split("-");
		const start = parseInt(range[0], 10);
		const end = range.length > 1 ? parseInt(range[1], 10) : start;
		if (Number.isNaN(start) || Number.isNaN(end)) {
			continue;
		}
		if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
			throw new Error(`page out of range: ${trimmed}`);
		}
		if (start > end) {
			throw new Error(`invalid range: ${trimmed}`);
		}
		for (let p = start; p <= end; p++) {
			pages.add(p);
		}
	}
	return [...pages].sort((a, b) => a - b);
}

export async function mergePdfs(buffers) {
	const warnings = [];
	const doc = await PDFDocument.create();
	for (const buffer of buffers) {
		const source = await PDFDocument.load(buffer);
		const copied = await doc.copyPages(source, source.getPageIndices());
		copied.forEach((page) => doc.addPage(page));
	}
	const merged = await doc.save();
	return { buffer: merged, warnings };
}

export async function extractPages(buffer, rangeStr) {
	const warnings = [];
	const source = await PDFDocument.load(buffer);
	const totalPages = source.getPageCount();
	const pages = parsePageRanges(rangeStr, totalPages);
	const doc = await PDFDocument.create();
	if (pages.length === 0) {
		return { buffer: await doc.save(), warnings };
	}
	const copied = await doc.copyPages(
		source,
		pages.map((p) => p - 1),
	);
	copied.forEach((page) => doc.addPage(page));
	const extracted = await doc.save();
	return { buffer: extracted, warnings };
}
