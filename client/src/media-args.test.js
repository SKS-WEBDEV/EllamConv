import { describe, expect, it } from "vitest";
import { buildMediaArgs } from "./media-args.js";

describe("buildMediaArgs", () => {
	describe("audio extraction", () => {
		it("builds MP3 extraction args", () => {
			const args = buildMediaArgs({
				target: "mp3",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).toContain("-vn");
			expect(args).toContain("-codec:a");
			expect(args).toContain("libmp3lame");
			expect(args).toContain("-b:a");
			expect(args).toContain("128k");
		});

		it("builds WAV extraction args", () => {
			const args = buildMediaArgs({
				target: "wav",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).toContain("-vn");
			expect(args).toContain("-codec:a");
			expect(args).toContain("pcm_s16le");
		});
	});

	describe("video scaling", () => {
		it("1080p scales to height 1080", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "1080p",
				bitrate: "128k",
			});
			expect(args).toContain("-vf");
			expect(args).toContain("scale=-2:1080");
		});

		it("720p scales to height 720", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "720p",
				bitrate: "128k",
			});
			expect(args).toContain("scale=-2:720");
		});

		it("480p scales to height 480", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "480p",
				bitrate: "128k",
			});
			expect(args).toContain("scale=-2:480");
		});

		it("original keeps input resolution (no scale filter)", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).not.toContain("scale=");
		});
	});

	describe("trim validation", () => {
		it("includes trim options when start and end are set", () => {
			const args = buildMediaArgs({
				target: "mp4",
				resolution: "original",
				bitrate: "128k",
				trimStart: 5,
				trimEnd: 10,
			});
			expect(args).toContain("-ss");
			expect(args).toContain("5");
			expect(args).toContain("-to");
			expect(args).toContain("10");
		});

		it("rejects trimStart >= trimEnd", () => {
			expect(() =>
				buildMediaArgs({
					target: "mp4",
					resolution: "original",
					bitrate: "128k",
					trimStart: 10,
					trimEnd: 5,
				}),
			).toThrow("trimStart must be less than trimEnd");
		});
	});

	describe("animation", () => {
		it("GIF output uses 12 fps", () => {
			const args = buildMediaArgs({
				target: "gif",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).toContain("-r");
			expect(args).toContain("12");
		});

		it("animated WebP uses 12 fps", () => {
			const args = buildMediaArgs({
				target: "webp",
				resolution: "original",
				bitrate: "128k",
			});
			expect(args).toContain("-r");
			expect(args).toContain("12");
		});
	});
});
