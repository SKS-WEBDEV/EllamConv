import JSZip from "jszip";
import { archivePreview, archiveValidateLimits } from "../archive.js";

// Re-compresses a ZIP at the highest level, within the safety limits.
export async function convertArchive(file, settings = {}) {
	const buffer = await file.arrayBuffer();
	const { files } = await archivePreview(buffer);
	const expanded = files.reduce((sum, f) => sum + f.size, 0);
	const check = archiveValidateLimits(buffer.byteLength, expanded, files.length);
	if (!check.ok) throw new Error(check.error);
	const zip = await JSZip.loadAsync(buffer);
	return zip.generateAsync({
		type: "blob",
		mimeType: "application/zip",
		compression: "DEFLATE",
		compressionOptions: { level: settings.level ?? 9 },
	});
}
