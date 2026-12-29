import { PDFDocument } from "pdf-lib";
import { calculateFitDimensions } from "../image-tools.js";

const MIME = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };
const MAX_SIDE = 16384;
const SIZES = { a4: [595, 842], letter: [612, 792] };

// Decoding through <img> handles SVG too, and never runs scripts inside it.
function loadImage(blob) {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(blob);
		const img = new Image();
		img.onload = () => {
			URL.revokeObjectURL(url);
			resolve(img);
		};
		img.onerror = () => {
			URL.revokeObjectURL(url);
			reject(new Error("could not read this image"));
		};
		img.src = url;
	});
}

function draw(img, mime, { maxWidth, maxHeight, background = "#ffffff" }) {
	const width = img.naturalWidth || 1024;
	const height = img.naturalHeight || 1024;
	const fit = calculateFitDimensions(width, height, maxWidth || width, maxHeight || height);
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, fit.width);
	canvas.height = Math.max(1, fit.height);
	if (canvas.width > MAX_SIDE || canvas.height > MAX_SIDE) throw new Error("image is too large");
	const ctx = canvas.getContext("2d");
	ctx.imageSmoothingQuality = "high";
	if (mime === "image/jpeg") {
		// JPEG has no transparency
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}
	ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
	return canvas;
}

function toBlob(canvas, mime, quality) {
	return new Promise((resolve, reject) => {
		canvas.toBlob(
			(blob) => {
				if (blob && blob.type === mime) resolve(blob);
				else reject(new Error(`this browser cannot create ${mime} files`));
			},
			mime,
			quality,
		);
	});
}

export async function convertImage(file, ext, target, settings = {}) {
	const source = ext === "svg" ? new Blob([await file.arrayBuffer()], { type: "image/svg+xml" }) : file;
	const img = await loadImage(source);

	if (target !== "pdf") {
		const quality = settings.quality ? settings.quality / 100 : undefined;
		return toBlob(draw(img, MIME[target], settings), MIME[target], quality);
	}

	const canvas = draw(img, "image/png", settings);
	const png = await (await toBlob(canvas, "image/png")).arrayBuffer();
	const doc = await PDFDocument.create();
	const embedded = await doc.embedPng(png);
	const margin = settings.margin ?? 0;
	let [pageWidth, pageHeight] = SIZES[settings.pageSize] || [canvas.width + margin * 2, canvas.height + margin * 2];
	// Turn the sheet sideways for wide images
	if (SIZES[settings.pageSize] && canvas.width > canvas.height) [pageWidth, pageHeight] = [pageHeight, pageWidth];
	const box = calculateFitDimensions(canvas.width, canvas.height, pageWidth - margin * 2, pageHeight - margin * 2);
	const page = doc.addPage([pageWidth, pageHeight]);
	page.drawImage(embedded, { x: (pageWidth - box.width) / 2, y: (pageHeight - box.height) / 2, ...box });
	return new Blob([await doc.save()], { type: "application/pdf" });
}
