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

// H.264 needs even dimensions and a widely supported pixel format
const MP4_ARGS = ["-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p"];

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

export async function convertMedia(file, ext, target, onProgress) {
	const ffmpeg = await getFFmpeg();
	const input = `input.${ext}`;
	const output = `output.${target}`;
	const handler = ({ progress }) => onProgress?.(Math.min(99, Math.max(0, Math.round(progress * 100))));
	const args = [...(target === "mp4" ? MP4_ARGS : []), ...buildMediaArgs({ target, bitrate: "128k" })];

	ffmpeg.on("progress", handler);
	try {
		await ffmpeg.writeFile(input, new Uint8Array(await file.arrayBuffer()));
		const code = await ffmpeg.exec(["-i", input, ...args, output]);
		if (code !== 0) throw new Error("conversion failed (no audio track, or unsupported file)");
		const data = await ffmpeg.readFile(output);
		return new Blob([data], { type: MIME[target] });
	} finally {
		ffmpeg.off("progress", handler);
		await ffmpeg.deleteFile(input).catch(() => {});
		await ffmpeg.deleteFile(output).catch(() => {});
	}
}
