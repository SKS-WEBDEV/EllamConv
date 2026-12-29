// Groups extensions by family; each family has its own colour in the interface.
export const KINDS = [
	{ id: "image", name: "Images", inputs: ["png", "jpg", "jpeg", "webp", "gif", "bmp", "svg"], outputs: "PNG, JPEG, WEBP, PDF" },
	{ id: "media", name: "Audio and video", inputs: ["mp4", "webm", "mp3", "wav", "aac", "flac", "ogg", "m4a"], outputs: "MP4, GIF, MP3, WAV, AAC, FLAC, OGG, M4A" },
	{ id: "data", name: "Data", inputs: ["json", "jsonl", "yaml", "yml", "csv", "tsv", "xlsx", "xls"], outputs: "JSON, JSONL, YAML, CSV, TSV, XLSX" },
	{ id: "document", name: "Documents", inputs: ["pdf", "html", "txt"], outputs: "PDF, HTML" },
	{ id: "archive", name: "Archives", inputs: ["zip"], outputs: "Recompressed ZIP" },
];

export const kindOf = (ext) => KINDS.find((k) => k.inputs.includes(ext))?.id || "other";
