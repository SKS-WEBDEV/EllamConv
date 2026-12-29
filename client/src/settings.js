// Conversion options per input/target pair, their defaults, and saved preferences.
import { extensionOf } from "./formats.js";

const STORAGE_KEY = "ellamconv-settings";
const AUDIO = ["mp3", "wav", "aac", "flac", "ogg", "m4a"];
const VIDEO_INPUTS = ["mp4", "webm"];
const IMAGE_INPUTS = ["png", "jpg", "jpeg", "webp", "gif", "bmp", "svg"];

const select = (key, label, options, value, hint) => ({ key, label, type: "select", options, value, hint });
const number = (key, label, min, max, placeholder, hint) => ({ key, label, type: "number", min, max, placeholder, value: "", hint });
const range = (key, label, min, max, value, hint, unit = "") => ({ key, label, type: "range", min, max, value, hint, unit });
const check = (key, label, value = false) => ({ key, label, type: "checkbox", value });

const size = [
	number("maxWidth", "Max width (px)", 1, 16384, "Original"),
	number("maxHeight", "Max height (px)", 1, 16384, "Original", "Images are only ever scaled down, keeping their shape."),
];
const trim = [
	number("trimStart", "Start at (seconds)", 0, 86400, "Beginning"),
	number("trimEnd", "End at (seconds)", 0, 86400, "End"),
];
const bitrate = select(
	"bitrate",
	"Bitrate",
	[["96k", "96 kbps (small)"], ["128k", "128 kbps"], ["192k", "192 kbps"], ["256k", "256 kbps"], ["320k", "320 kbps (best)"]],
	"128k",
);
const sampleRate = select("sampleRate", "Sample rate", [["", "Original"], ["22050", "22.05 kHz"], ["44100", "44.1 kHz"], ["48000", "48 kHz"]], "");
const channels = select("channels", "Channels", [["", "Original"], ["1", "Mono"], ["2", "Stereo"]], "");
const page = [
	select("pageSize", "Page size", [["a4", "A4"], ["letter", "Letter"]], "a4"),
	range("margin", "Margin", 18, 90, 50, "", " pt"),
];

export function fieldsFor(input, target) {
	const ext = input.toLowerCase();
	if (IMAGE_INPUTS.includes(ext)) {
		if (target === "pdf") {
			return [
				select("pageSize", "Page size", [["fit", "Same as image"], ["a4", "A4"], ["letter", "Letter"]], "fit"),
				range("margin", "Margin", 0, 72, 0, "", " pt"),
				...size,
			];
		}
		const fields = [];
		if (target !== "png") fields.push(range("quality", "Quality", 10, 100, target === "webp" ? 80 : 85, "Lower quality gives a smaller file.", "%"));
		if (target === "jpeg") fields.push({ key: "background", label: "Background for transparent areas", type: "color", value: "#ffffff" });
		return [...fields, ...size];
	}
	if (target === "mp4") {
		return [
			select("resolution", "Resolution", [["original", "Original"], ["1080p", "1080p"], ["720p", "720p"], ["480p", "480p"]], "original"),
			select("crf", "Quality", [["18", "High (larger file)"], ["23", "Balanced"], ["28", "Small file"]], "23"),
			check("mute", "Remove audio"),
			...trim,
		];
	}
	if (target === "gif" && VIDEO_INPUTS.includes(ext)) {
		return [
			range("fps", "Frames per second", 5, 30, 12, "", " fps"),
			number("width", "Width (px)", 16, 1920, "Original"),
			...trim,
		];
	}
	if (AUDIO.includes(target)) {
		const lossless = target === "wav" || target === "flac";
		return [...(lossless ? [] : [bitrate]), sampleRate, channels, ...trim];
	}
	if (target === "csv") {
		return [select("delimiter", "Separator", [[",", "Comma"], [";", "Semicolon"], ["|", "Pipe"]], ",")];
	}
	if (target === "json") return [select("indent", "Indentation", [["2", "2 spaces"], ["4", "4 spaces"], ["0", "Minified"]], "2")];
	if (target === "xlsx") return [{ key: "sheetName", label: "Sheet name", type: "text", value: "Sheet1" }];
	if (target === "pdf" && (ext === "txt" || ext === "html")) return [...page, range("fontSize", "Font size", 8, 20, 11, "", " pt")];
	if (target === "zip") return [range("level", "Compression level", 1, 9, 9, "9 is smallest and slowest.")];
	return [];
}

function clean(field, value) {
	if (value === undefined) return field.value;
	if (field.type === "checkbox") return Boolean(value);
	if (field.type === "select") return field.options.some(([v]) => v === value) ? value : field.value;
	if (field.type === "number" || field.type === "range") {
		if (value === "" || !Number.isFinite(Number(value))) return field.value;
		return Math.min(field.max, Math.max(field.min, Number(value)));
	}
	return String(value);
}

// Keeps only the options that apply to this conversion, filled in with valid values.
export function resolveSettings(fileName, target, values = {}) {
	return Object.fromEntries(fieldsFor(extensionOf(fileName), target).map((f) => [f.key, clean(f, values[f.key])]));
}

function readStore() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
	} catch {
		return {};
	}
}

export function savedSettings(fileName, target) {
	return resolveSettings(fileName, target, readStore()[target]);
}

// Trim points belong to one particular file, so they are not remembered.
export function rememberSettings(target, settings) {
	const { trimStart, trimEnd, ...keep } = settings;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readStore(), [target]: keep }));
	} catch {
		// private mode or full storage: settings still apply to this session
	}
}
