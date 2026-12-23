import { describe, expect, it } from "vitest";
import { CATEGORIES, getCategories, getDefault, getTargets } from "./file-config.js";

describe("file-config", () => {
	it("exposes the standard categories", () => {
		expect(CATEGORIES).toContain("image");
		expect(CATEGORIES).toContain("media");
		expect(CATEGORIES).toContain("data");
		expect(CATEGORIES).toContain("document");
		expect(CATEGORIES).toContain("archive");
	});

	it("getCategories returns all categories", () => {
		expect(getCategories()).toEqual(CATEGORIES);
	});

	it("image targets include PNG, JPEG, WebP, PDF", () => {
		const targets = getTargets("image");
		expect(targets).toContain("png");
		expect(targets).toContain("jpeg");
		expect(targets).toContain("webp");
		expect(targets).toContain("pdf");
	});

	it("media targets include MP3, MP4, GIF", () => {
		const targets = getTargets("media");
		expect(targets).toContain("mp3");
		expect(targets).toContain("mp4");
		expect(targets).toContain("gif");
	});

	it("data targets include JSON, CSV, YAML", () => {
		const targets = getTargets("data");
		expect(targets).toContain("json");
		expect(targets).toContain("csv");
		expect(targets).toContain("yaml");
	});

	it("getDefault returns defaults for image→png", () => {
		const def = getDefault("image", "png");
		expect(def.quality).toBe(0.92);
	});

	it("getDefault throws on unknown category", () => {
		expect(() => getDefault("not-a-category", "png")).toThrow("unknown category");
	});

	it("getDefault throws on unknown target for category", () => {
		expect(() => getDefault("image", "not-a-target")).toThrow("unknown target");
	});
});
