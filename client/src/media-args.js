const RESOLUTION_HEIGHT = {
	"1080p": 1080,
	"720p": 720,
	"480p": 480,
};

const AUDIO_CODECS = {
	mp3: "libmp3lame",
	wav: "pcm_s16le",
	aac: "aac",
	flac: "flac",
	ogg: "libvorbis",
	m4a: "aac",
};

export function buildMediaArgs({ target, resolution, bitrate, trimStart, trimEnd }) {
	const args = [];

	// Audio extraction: drop video
	const isAudioOnly = ["mp3", "wav", "aac", "flac", "ogg", "m4a"].includes(target);
	if (isAudioOnly) {
		args.push("-vn");
		const codec = AUDIO_CODECS[target] || "aac";
		args.push("-codec:a", codec);
		if (bitrate && target !== "wav" && target !== "flac") {
			args.push("-b:a", bitrate);
		}
		return args;
	}

	// Video: resolution scaling
	if (resolution && resolution !== "original") {
		const height = RESOLUTION_HEIGHT[resolution];
		if (height) {
			args.push("-vf", `scale=-2:${height}`);
		}
	}

	// Trim validation
	if (trimStart !== undefined || trimEnd !== undefined) {
		if (trimStart === undefined || trimEnd === undefined) {
			throw new Error("trimStart and trimEnd must both be set");
		}
		if (trimStart >= trimEnd) {
			throw new Error("trimStart must be less than trimEnd");
		}
		args.push("-ss", String(trimStart));
		args.push("-to", String(trimEnd));
	}

	// Animation frame rate
	if (target === "gif" || target === "webp") {
		args.push("-r", "12");
	}

	return args;
}
