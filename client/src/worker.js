import { buildMediaArgs } from "./media-args.js";

export { buildMediaArgs };

const MEDIA_TARGETS = ["mp3", "mp4", "wav", "aac", "flac", "ogg", "m4a", "gif", "webm"];

export function isMediaJob(job) {
	return job && job.action === "convert" && MEDIA_TARGETS.includes(job.target);
}

// FFmpeg.wasm is loaded lazily, only inside a real Worker context.
let ffmpeg = null;

async function ensureFFmpeg() {
	if (ffmpeg) return ffmpeg;
	const { createFFmpeg } = await import("@ffmpeg/core");
	ffmpeg = createFFmpeg({ log: true });
	await ffmpeg.load();
	return ffmpeg;
}

async function runMediaJob(job) {
	const ff = await ensureFFmpeg();
	const args = buildMediaArgs({
		target: job.target,
		resolution: job.resolution,
		bitrate: job.bitrate,
		trimStart: job.trimStart,
		trimEnd: job.trimEnd,
	});
	const inputName = `input.${job.ext}`;
	const outputName = `output.${job.target}`;
	ff.FS("writeFile", inputName, new Uint8Array(job.arrayBuffer));
	ff.setProgress(({ ratio }) => {
		self.postMessage({ status: "ffmpeg-progress", jobId: job.jobId, ratio });
	});
	ff.setLogger(({ message }) => {
		self.postMessage({ status: "ffmpeg-log", jobId: job.jobId, message });
	});
	await ff.run("-i", inputName, ...args, outputName);
	const data = ff.FS("readFile", outputName);
	return { status: "done", jobId: job.jobId, buffer: data.buffer, mime: `video/${job.target}` };
}

// Only wire up the message listener in a real Worker context.
if (typeof self !== "undefined" && typeof self.postMessage === "function") {
	self.addEventListener("message", async (event) => {
		const { jobId, action, ...rest } = event.data || {};
		try {
			if (action === "convert" && isMediaJob(event.data)) {
				self.postMessage({ status: "ffmpeg-ready", jobId });
				const result = await runMediaJob(event.data);
				self.postMessage(result);
			} else {
				self.postMessage({ status: "error", jobId, message: "unsupported job" });
			}
		} catch (err) {
			self.postMessage({ status: "error", jobId, message: err.message });
		}
	});
}
