import { describe, expect, it } from "vitest";
import { mediaArgs } from "./converters/media.js";
import { fieldsFor, rememberSettings, resolveSettings, savedSettings } from "./settings.js";

describe("settings", () => {
	it("shows the options that fit the conversion", () => {
		expect(fieldsFor("png", "webp").map((f) => f.key)).toEqual(["quality", "maxWidth", "maxHeight"]);
		expect(fieldsFor("mp3", "wav").map((f) => f.key)).not.toContain("bitrate");
	});

	it("clamps and drops invalid values", () => {
		const s = resolveSettings("a.png", "webp", { quality: 500, maxWidth: "abc", junk: 1 });
		expect(s).toEqual({ quality: 100, maxWidth: "", maxHeight: "" });
	});

	it("remembers preferences but not trim points", () => {
		rememberSettings("mp3", { bitrate: "320k", trimStart: 5 });
		expect(savedSettings("a.wav", "mp3")).toMatchObject({ bitrate: "320k", trimStart: "" });
		localStorage.clear();
	});

	it("builds FFmpeg arguments from settings", () => {
		expect(mediaArgs("mp3", { bitrate: "192k", channels: "1", trimStart: 1, trimEnd: 3 })).toEqual(
			["-ss", "1", "-to", "3", "-vn", "-codec:a", "libmp3lame", "-b:a", "192k", "-ac", "1"],
		);
		expect(() => mediaArgs("mp3", { trimStart: 5, trimEnd: 2 })).toThrow("end time");
	});
});
