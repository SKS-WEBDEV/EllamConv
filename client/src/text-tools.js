import DOMPurify from "dompurify";

export function sanitizeHtml(html) {
	if (!html) {
		return "";
	}
	return DOMPurify.sanitize(html, {
		ALLOWED_ATTR: {
			"*": ["class"],
			a: ["href"],
			img: ["src", "alt"],
		},
	});
}

export function escapeHtml(text) {
	if (!text) {
		return "";
	}
	return text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#039;");
}
