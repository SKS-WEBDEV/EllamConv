const UNITS = ["B", "KB", "MB", "GB", "TB"];

export function formatSize(bytes) {
	if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes < 0) {
		throw new Error("size must be non-negative");
	}
	if (bytes === 0) {
		return "0 B";
	}
	const exp = Math.floor(Math.log(bytes) / Math.log(1024));
	const unitIndex = Math.min(exp, UNITS.length - 1);
	const value = bytes / 1024 ** unitIndex;
	const formatted = value % 1 === 0 ? value.toString() : value.toFixed(1);
	return `${formatted} ${UNITS[unitIndex]}`;
}
