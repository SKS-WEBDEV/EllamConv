export const compressionModes = [
	"best-effort",
	"balanced",
	"best-compression",
	"percentage",
	"size",
];

export function compressionTarget(mode, options, inputBytes) {
	if (!compressionModes.includes(mode)) {
		throw new Error(`unknown mode: ${mode}`);
	}

	if (mode === "percentage") {
		const { reduction } = options;
		if (typeof reduction !== "number" || reduction < 1 || reduction > 90) {
			throw new Error("reduction must be between 1 and 90");
		}
		const targetBytes = Math.floor(inputBytes * (1 - reduction / 100));
		return { mode, targetBytes, reduction };
	}

	if (mode === "size") {
		const { targetMB } = options;
		if (typeof targetMB !== "number" || targetMB <= 0) {
			throw new Error("targetMB must be positive");
		}
		const targetBytes = Math.floor(targetMB * 1024 * 1024);
		return { mode, targetBytes, targetMB };
	}

	return { mode, targetBytes: null };
}
