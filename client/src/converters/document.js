import { PDFDocument, StandardFonts } from "pdf-lib";
import { escapeHtml, sanitizeHtml } from "../text-tools.js";

const SIZES = { a4: [595, 842], letter: [612, 792] };

function htmlToText(html) {
	const spaced = sanitizeHtml(html).replace(/<\/(p|div|h[1-6]|li|tr|section|article)>|<br\s*\/?>/gi, "$&\n");
	return new DOMParser().parseFromString(spaced, "text/html").body.textContent.replace(/\n{3,}/g, "\n\n").trim();
}

function wrap(line, font, PAGE) {
	const max = PAGE.width - PAGE.margin * 2;
	const fits = (s) => font.widthOfTextAtSize(s, PAGE.size) <= max;
	const out = [];
	let current = "";
	for (const word of line.split(" ")) {
		const next = current ? `${current} ${word}` : word;
		if (fits(next)) {
			current = next;
			continue;
		}
		if (current) out.push(current);
		current = "";
		for (const char of word) {
			if (!fits(current + char)) {
				out.push(current);
				current = "";
			}
			current += char;
		}
	}
	out.push(current);
	return out;
}

async function textToPdf(text, { pageSize = "a4", margin = 50, fontSize = 11 } = {}) {
	const [width, height] = SIZES[pageSize];
	const PAGE = { width, height, margin, size: fontSize, line: Math.round(fontSize * 1.4) };
	const doc = await PDFDocument.create();
	const font = await doc.embedFont(StandardFonts.Helvetica);
	const clean = text.replace(/\r\n?/g, "\n").replace(/\t/g, "    ");
	const supported = new Set(font.getCharacterSet());
	for (const char of clean) {
		if (char !== "\n" && !supported.has(char.codePointAt(0))) {
			throw new Error(`PDF export supports Latin text only (found "${char}")`);
		}
	}
	let page = doc.addPage([PAGE.width, PAGE.height]);
	let y = PAGE.height - PAGE.margin;
	for (const line of clean.split("\n").flatMap((l) => wrap(l, font, PAGE))) {
		if (y < PAGE.margin) {
			page = doc.addPage([PAGE.width, PAGE.height]);
			y = PAGE.height - PAGE.margin;
		}
		page.drawText(line, { x: PAGE.margin, y, size: PAGE.size, font });
		y -= PAGE.line;
	}
	return new Blob([await doc.save()], { type: "application/pdf" });
}

export async function convertDocument(file, ext, target, settings = {}) {
	if (ext === "pdf") {
		// Re-save with compact object streams
		const doc = await PDFDocument.load(await file.arrayBuffer());
		return new Blob([await doc.save({ useObjectStreams: true })], { type: "application/pdf" });
	}
	const text = (await file.text()).replace(/^\uFEFF/, "");
	if (target === "pdf") return textToPdf(ext === "html" ? htmlToText(text) : text, settings);
	const body = ext === "html" ? sanitizeHtml(text) : `<pre>${escapeHtml(text)}</pre>`;
	return new Blob([`<!DOCTYPE html>\n<meta charset="UTF-8">\n${body}`], { type: "text/html" });
}
