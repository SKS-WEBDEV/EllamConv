// Which targets each input extension can really be converted to.
const IMAGE = ["png", "jpeg", "webp", "pdf"];
const AUDIO = ["mp3", "wav", "aac", "flac", "ogg", "m4a"];
const VIDEO = ["mp4", "gif", ...AUDIO];
const DATA = ["json", "jsonl", "yaml", "csv", "tsv", "xlsx"];

const without = (list, ...remove) => list.filter((t) => !remove.includes(t));

export const TARGETS = {
	png: without(IMAGE, "png"),
	jpg: without(IMAGE, "jpeg"),
	jpeg: without(IMAGE, "jpeg"),
	webp: without(IMAGE, "webp"),
	gif: IMAGE,
	bmp: IMAGE,
	svg: IMAGE,
	mp4: VIDEO,
	webm: VIDEO,
	mp3: without(AUDIO, "mp3"),
	wav: without(AUDIO, "wav"),
	aac: without(AUDIO, "aac"),
	flac: without(AUDIO, "flac"),
	ogg: without(AUDIO, "ogg"),
	m4a: without(AUDIO, "m4a"),
	json: without(DATA, "json"),
	jsonl: without(DATA, "jsonl"),
	yaml: without(DATA, "yaml"),
	yml: without(DATA, "yaml"),
	csv: without(DATA, "csv"),
	tsv: without(DATA, "tsv"),
	xlsx: without(DATA, "xlsx"),
	xls: DATA,
	txt: ["pdf", "html"],
	html: ["html", "pdf"],
	pdf: ["pdf"],
	zip: ["zip"],
};

export function extensionOf(name) {
	const dot = name.lastIndexOf(".");
	return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

export function targetsFor(name) {
	return TARGETS[extensionOf(name)] || [];
}

export function outputName(name, target) {
	const dot = name.lastIndexOf(".");
	const base = dot > 0 ? name.slice(0, dot) : name;
	return `${base}.${target === "jpeg" ? "jpg" : target}`;
}
