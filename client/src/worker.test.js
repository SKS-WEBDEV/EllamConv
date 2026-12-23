import { describe, expect, it } from "vitest";
import { buildMediaArgs, isMediaJob } from "./worker.js";

describe("worker", () => {
	describe("buildMediaArgs (re-exported)", () => {
		it("builds MP3 extraction args", () => {
			const args = buildMediaArgs({
				target: "mp3",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).toContain("-vn");
			expect(args).toContain("-codec:a");
			expect(args).toContain("libmp3lame");
		});

		it("scales 720p video", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "720p",
				bitrate: "128k",
			});
			expect(args).toContain("scale=-2:720");
		});
	});

	describe("isMediaJob", () => {
		it("identifies media conversion jobs", () => {
			expect(isMediaJob({ action: "convert", target: "mp4" })).toBe(true);
			expect(isMediaJob({ action: "convert", target: "mp3" })).toBe(true);
			expect(isMediaJob({ action: "convert", target: "png" })).toBe(false);
			expect(isMediaJob({ action: "compress", target: "image" })).toBe(false);
		});
	});
});
