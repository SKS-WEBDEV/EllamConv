export function calculateFitDimensions(srcW, srcH, maxW, maxH) {
	if (
		!Number.isFinite(srcW) ||
		!Number.isFinite(srcH) ||
		!Number.isFinite(maxW) ||
		!Number.isFinite(maxH) ||
		srcW <= 0 ||
		srcH <= 0 ||
		maxW <= 0 ||
		maxH <= 0
	) {
		throw new Error("dimensions must be positive");
	}
	const scale = Math.min(maxW / srcW, maxH / srcH);
	if (scale >= 1) {
		return { width: srcW, height: srcH };
	}
	return { width: Math.round(srcW * scale), height: Math.round(srcH * scale) };
}

export function calculateCropBox(srcW, srcH, x, y, w, h) {
	if (x < 0 || y < 0 || x >= srcW || y >= srcH) {
		throw new Error("crop origin out of bounds");
	}
	// Shift the box so it fits entirely within bounds, keeping full size when possible
	const finalX = Math.min(Math.max(0, x), Math.max(0, srcW - w));
	const finalY = Math.min(Math.max(0, y), Math.max(0, srcH - h));
	const finalWidth = Math.min(w, srcW - finalX);
	const finalHeight = Math.min(h, srcH - finalY);
	return { x: finalX, y: finalY, width: finalWidth, height: finalHeight };
}
