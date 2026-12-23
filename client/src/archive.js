import JSZip from "jszip";

const MAX_INPUT_MB = 80;
const MAX_EXPANDED_MB = 200;
const MAX_ENTRIES = 200;

export function archiveValidateLimits(inputBytes, expandedBytes, entryCount) {
	if (inputBytes > MAX_INPUT_MB * 1024 * 1024) {
		return { ok: false, error: `input exceeds ${MAX_INPUT_MB} MB` };
	}
	if (expandedBytes > MAX_EXPANDED_MB * 1024 * 1024) {
		return { ok: false, error: `expanded size exceeds ${MAX_EXPANDED_MB} MB` };
	}
	if (entryCount > MAX_ENTRIES) {
		return { ok: false, error: `exceeds ${MAX_ENTRIES} entries` };
	}
	return { ok: true };
}

export async function archivePreview(buffer) {
	const zip = await JSZip.loadAsync(buffer);
	const files = [];
	for (const [name, entry] of Object.entries(zip.files)) {
		if (entry.dir) continue;
		files.push({ name, size: entry._data ? entry._data.uncompressedSize : 0 });
	}
	return { files };
}

export async function archiveExtractFile(buffer, name) {
	const zip = await JSZip.loadAsync(buffer);
	const file = zip.files[name];
	if (!file || file.dir) {
		throw new Error(`file not found: ${name}`);
	}
	const content = await file.async("uint8array");
	return { content, name };
}
