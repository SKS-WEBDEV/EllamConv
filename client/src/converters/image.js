import { PDFDocument } from "pdf-lib";

const MIME = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };
const MAX_SIDE = 16384;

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

function draw(img, mime) {
	const canvas = document.createElement("canvas");
	canvas.width = img.naturalWidth || 1024;
	canvas.height = img.naturalHeight || 1024;
	if (canvas.width > MAX_SIDE || canvas.height > MAX_SIDE) throw new Error("image is too large");
	const ctx = canvas.getContext("2d");
	if (mime === "image/jpeg") {
		// JPEG has no transparency
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}
	ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
	return canvas;
}

function toBlob(canvas, mime) {
	return new Promise((resolve, reject) => {
		canvas.toBlob(
			(blob) => {
				if (blob && blob.type === mime) resolve(blob);
				else reject(new Error(`this browser cannot create ${mime} files`));
			},
			mime,
			0.9,
		);
	});
}

export async function convertImage(file, ext, target) {
	const source = ext === "svg" ? new Blob([await file.arrayBuffer()], { type: "image/svg+xml" }) : file;
	const img = await loadImage(source);

	if (target !== "pdf") return toBlob(draw(img, MIME[target]), MIME[target]);

	const canvas = draw(img, "image/png");
	const png = await (await toBlob(canvas, "image/png")).arrayBuffer();
	const doc = await PDFDocument.create();
	const embedded = await doc.embedPng(png);
	const page = doc.addPage([canvas.width, canvas.height]);
	page.drawImage(embedded, { x: 0, y: 0, width: canvas.width, height: canvas.height });
	return new Blob([await doc.save()], { type: "application/pdf" });
}
