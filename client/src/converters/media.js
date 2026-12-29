import { FFmpeg } from "@ffmpeg/ffmpeg";
import coreURL from "@ffmpeg/core?url";
import wasmURL from "@ffmpeg/core/wasm?url";
import { buildMediaArgs } from "../media-args.js";

const MIME = {
	mp4: "video/mp4",
	gif: "image/gif",
	mp3: "audio/mpeg",
	wav: "audio/wav",
	aac: "audio/aac",
	flac: "audio/flac",
	ogg: "audio/ogg",
	m4a: "audio/mp4",
};

const HEIGHTS = { "1080p": 1080, "720p": 720, "480p": 480 };

export function mediaArgs(target, settings = {}) {
	const { trimStart, trimEnd } = settings;
	const from = Number(trimStart || 0);
	if (trimEnd !== undefined && trimEnd !== "" && Number(trimEnd) <= from) {
		throw new Error("end time must be after start time");
	}
	const args = [];
	if (from > 0) args.push("-ss", String(from));
	if (trimEnd !== undefined && trimEnd !== "") args.push("-to", String(trimEnd));

	if (target === "mp4") {
		// H.264 needs even dimensions and a widely supported pixel format
		const height = HEIGHTS[settings.resolution];
		const scale = height ? `scale=-2:'min(${height},trunc(ih/2)*2)'` : "scale=trunc(iw/2)*2:trunc(ih/2)*2";
		args.push("-vf", scale, "-c:v", "libx264", "-preset", "veryfast", "-crf", settings.crf ?? "23", "-pix_fmt", "yuv420p");
		if (settings.mute) args.push("-an");
		return args;
	}
	if (target === "gif") {
		args.push("-r", String(settings.fps ?? 12));
		if (settings.width) args.push("-vf", `scale=${settings.width}:-1:flags=lanczos`);
		return args;
	}
	args.push(...buildMediaArgs({ target, bitrate: settings.bitrate ?? "128k" }));
	if (settings.sampleRate) args.push("-ar", settings.sampleRate);
	if (settings.channels) args.push("-ac", settings.channels);
	return args;
}

let loading = null;

function getFFmpeg() {
	if (!loading) {
		const ffmpeg = new FFmpeg();
		loading = ffmpeg.load({ coreURL, wasmURL }).then(
			() => ffmpeg,
			(err) => {
				loading = null; // allow a retry
				throw err;
			},
		);
	}
	return loading;
}

export async function convertMedia(file, ext, target, settings, onProgress) {
	const options = mediaArgs(target, settings); // fail on bad input before loading FFmpeg
	const ffmpeg = await getFFmpeg();
	const input = `input.${ext}`;
	const output = `output.${target}`;
	const handler = ({ progress }) => onProgress?.(Math.min(99, Math.max(0, Math.round(progress * 100))));

	ffmpeg.on("progress", handler);
	try {
		await ffmpeg.writeFile(input, new Uint8Array(await file.arrayBuffer()));
		const code = await ffmpeg.exec(["-i", input, ...options, output]);
		if (code !== 0) throw new Error("conversion failed (no audio track, or unsupported file)");
		const data = await ffmpeg.readFile(output);
		return new Blob([data], { type: MIME[target] });
	} catch (err) {
		// A crashed core (for example out of memory) cannot be reused
		if (!String(err?.message).startsWith("conversion failed")) {
			ffmpeg.terminate();
			loading = null;
		}
		throw err;
	} finally {
		ffmpeg.off("progress", handler);
		await ffmpeg.deleteFile(input).catch(() => {});
		await ffmpeg.deleteFile(output).catch(() => {});
	}
}
