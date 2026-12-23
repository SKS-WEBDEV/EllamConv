const MODES = ["best-effort", "balanced", "best-compression", "percentage", "size"];

export function pdfCompressionPlan(mode, inputBytes, options = {}) {
	if (!MODES.includes(mode)) {
		throw new Error(`unknown mode: ${mode}`);
	}

	if (mode === "best-effort") {
		return { mode, rasterize: false, dpi: null, targetBytes: null };
	}

	if (mode === "balanced") {
		return { mode, rasterize: true, dpi: 150, targetBytes: null };
	}

	if (mode === "best-compression") {
		return { mode, rasterize: true, dpi: 96, targetBytes: null };
	}

	if (mode === "percentage") {
		const { reduction } = options;
		if (typeof reduction !== "number" || reduction < 1 || reduction > 90) {
			throw new Error("reduction must be between 1 and 90");
		}
		const targetBytes = Math.floor(inputBytes * (1 - reduction / 100));
		return { mode, rasterize: true, dpi: 150, targetBytes };
	}

	if (mode === "size") {
		const { targetMB } = options;
		if (typeof targetMB !== "number" || targetMB <= 0) {
			throw new Error("targetMB must be positive");
		}
		const targetBytes = Math.floor(targetMB * 1024 * 1024);
		return { mode, rasterize: true, dpi: 150, targetBytes };
	}
}
