import { extensionOf, outputName, targetsFor } from "./formats.js";

const DATA = ["json", "jsonl", "yaml", "yml", "csv", "tsv", "xlsx", "xls"];
const IMAGE = ["png", "jpg", "jpeg", "webp", "gif", "bmp", "svg"];
const DOCUMENT = ["pdf", "html", "txt"];
const MAX_INPUT_MB = 500;

// Converters are loaded on demand to keep the first page load small.
export async function convertFile(file, target, settings = {}, onProgress) {
	const ext = extensionOf(file.name);
	if (!targetsFor(file.name).includes(target)) throw new Error(`cannot convert .${ext} to ${target}`);
	if (file.size > MAX_INPUT_MB * 1024 * 1024) throw new Error(`file exceeds ${MAX_INPUT_MB} MB`);

	let blob;
	if (IMAGE.includes(ext)) blob = await (await import("./converters/image.js")).convertImage(file, ext, target, settings);
	else if (DATA.includes(ext)) blob = await (await import("./converters/data.js")).convertData(file, ext, target, settings);
	else if (DOCUMENT.includes(ext))
		blob = await (await import("./converters/document.js")).convertDocument(file, ext, target, settings);
	else if (ext === "zip") blob = await (await import("./converters/archive.js")).convertArchive(file, settings);
	else blob = await (await import("./converters/media.js")).convertMedia(file, ext, target, settings, onProgress);

	return { blob, name: outputName(file.name, target) };
}
