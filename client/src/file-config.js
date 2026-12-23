export const CATEGORIES = ["image", "media", "data", "document", "archive"];

const TARGETS = {
	image: ["png", "jpeg", "webp", "pdf"],
	media: ["mp3", "mp4", "gif", "wav", "aac", "flac", "ogg", "m4a"],
	data: ["json", "jsonl", "yaml", "csv", "tsv", "xlsx"],
	document: ["html", "pdf"],
	archive: ["zip"],
};

const DEFAULTS = {
	image: {
		png: { quality: 0.92 },
		jpeg: { quality: 0.85 },
		webp: { quality: 0.85 },
		pdf: {},
	},
	media: {
		mp3: { bitrate: "128k" },
		mp4: { resolution: "1080p" },
		gif: {},
		wav: {},
		aac: { bitrate: "128k" },
		flac: {},
		ogg: {},
		m4a: { bitrate: "128k" },
	},
	data: {
		json: {},
		jsonl: {},
		yaml: {},
		csv: {},
		tsv: {},
		xlsx: {},
	},
	document: {
		html: {},
		pdf: {},
	},
	archive: {
		zip: {},
	},
};

export function getCategories() {
	return CATEGORIES;
}

export function getTargets(category) {
	if (!TARGETS[category]) {
		throw new Error(`unknown category: ${category}`);
	}
	return TARGETS[category];
}

export function getDefault(category, target) {
	if (!DEFAULTS[category]) {
		throw new Error(`unknown category: ${category}`);
	}
	if (!DEFAULTS[category][target]) {
		throw new Error(`unknown target: ${target}`);
	}
	return DEFAULTS[category][target];
}
