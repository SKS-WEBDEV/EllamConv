import JSZip from "jszip";

const MAX_ENTRIES = 200;
const MAX_INPUT_MB = 80;
const MAX_EXPANDED_MB = 200;

export function zipCollisionFreeName(name, existing) {
	if (!existing.includes(name)) {
		return name;
	}
	const dot = name.lastIndexOf(".");
	const base = dot === -1 ? name : name.slice(0, dot);
	const ext = dot === -1 ? "" : name.slice(dot);
	let i = 1;
	let candidate = `${base} (${i})${ext}`;
	while (existing.includes(candidate)) {
		i++;
		candidate = `${base} (${i})${ext}`;
	}
	return candidate;
}

export async function zipEntries(buffer) {
	const zip = await JSZip.loadAsync(buffer);
	return Object.keys(zip.files).filter((name) => !zip.files[name].dir);
}

export async function zipExtractSelection(buffer, selection) {
	const zip = await JSZip.loadAsync(buffer);
	const allNames = Object.keys(zip.files).filter((name) => !zip.files[name].dir);

	if (selection.length > MAX_ENTRIES) {
		throw new Error(`entry limit: max ${MAX_ENTRIES} entries per extraction`);
	}

	const out = new JSZip();
	for (const name of selection) {
		const file = zip.files[name];
		if (!file || file.dir) {
			continue;
		}
		const content = await file.async("uint8array");
		out.file(name, content);
	}
	const outBuffer = await out.generateAsync({ type: "uint8array" });
	return { buffer: outBuffer };
}
