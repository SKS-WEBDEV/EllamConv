const EXTERNAL_URL_RE = /^https?:\/\//i;

export function sanitizeSvg(svg) {
	const parser = new DOMParser();
	const doc = parser.parseFromString(svg, "text/html");
	const svgEl = doc.querySelector("svg");
	if (!svgEl) {
		return svg;
	}

	// Remove script elements
	svgEl.querySelectorAll("script").forEach((el) => el.remove());

	// Remove image elements with external references
	svgEl.querySelectorAll("image").forEach((el) => {
		const href = el.getAttribute("href") || el.getAttribute("xlink:href");
		if (href && EXTERNAL_URL_RE.test(href)) {
			el.remove();
		}
	});

	// Remove anchor elements linking externally
	svgEl.querySelectorAll("a").forEach((el) => {
		const href = el.getAttribute("href") || el.getAttribute("xlink:href");
		if (href && EXTERNAL_URL_RE.test(href)) {
			el.remove();
		}
	});

	// Remove inline event handlers
	svgEl.querySelectorAll("*").forEach((el) => {
		for (const attr of el.getAttributeNames()) {
			if (/^on/i.test(attr)) {
				el.removeAttribute(attr);
			}
		}
	});

	return svgEl.outerHTML;
}

export async function rasterizeSvg(svg, width, height) {
	if (!svg || !svg.trim()) {
		throw new Error("empty SVG input");
	}
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			reject(new Error("rasterize timed out"));
		}, 5000);
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		const img = new Image();
		const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
		img.onload = () => {
			clearTimeout(timer);
			ctx.drawImage(img, 0, 0, width, height);
			resolve(canvas.toDataURL("image/png"));
		};
		img.onerror = () => {
			clearTimeout(timer);
			reject(new Error("failed to rasterize SVG"));
		};
		img.src = dataUrl;
	});
}
