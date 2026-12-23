import { describe, expect, it } from "vitest";
import { escapeHtml, sanitizeHtml } from "./text-tools.js";

describe("text-tools", () => {
	describe("sanitizeHtml", () => {
		it("preserves text content of safe HTML", () => {
			const result = sanitizeHtml("<h1>Title</h1><p>Paragraph</p>");
			expect(result).toContain("Title");
			expect(result).toContain("Paragraph");
		});

		it("removes script tags", () => {
			const result = sanitizeHtml("<script>alert(1)</script>");
			expect(result).not.toContain("script");
			expect(result).not.toContain("alert");
		});

		it("removes event handlers", () => {
			const result = sanitizeHtml('<img onerror="alert(1)" src="x">');
			expect(result).not.toContain("onerror");
			expect(result).not.toContain("alert");
		});

		it("removes external images", () => {
			const result = sanitizeHtml('<img src="http://evil.com/img.png">');
			expect(result).not.toContain("evil.com");
		});

		it("removes javascript: URLs", () => {
			const result = sanitizeHtml('<a href="javascript:alert(1)">link</a>');
			expect(result).not.toContain("javascript:");
		});

		it("handles empty input", () => {
			expect(sanitizeHtml("")).toBe("");
		});
	});

	describe("escapeHtml", () => {
		it("escapes HTML special characters", () => {
			expect(escapeHtml("<div>test</div>")).toBe("&lt;div&gt;test&lt;/div&gt;");
		});

		it("escapes quotes and ampersand", () => {
			expect(escapeHtml('a & b "c"')).toBe("a &amp; b &quot;c&quot;");
		});

		it("handles empty input", () => {
			expect(escapeHtml("")).toBe("");
		});
	});
});
