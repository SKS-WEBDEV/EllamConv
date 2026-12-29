// Downloads everything the app can ever need, so it works without a connection.
const CACHE_NAME = "ellamconv-v3"; // must match public/sw.js

export const supported = () => "serviceWorker" in navigator && "caches" in window;

async function fileList() {
	const response = await fetch("/offline.json");
	if (!response.ok || response.redirected) throw new Error("could not read the file list");
	return (await response.json()).files; // [{ url, size }]
}

async function missing(cache, files) {
	const cached = await Promise.all(files.map((f) => cache.match(f.url, { ignoreVary: true })));
	return files.filter((_, i) => !cached[i]);
}

export async function offlineStatus() {
	const files = await fileList();
	const todo = await missing(await caches.open(CACHE_NAME), files);
	return { ready: todo.length === 0, bytes: todo.reduce((sum, f) => sum + f.size, 0) };
}

export async function downloadForOffline(onProgress) {
	await navigator.serviceWorker.ready;
	const cache = await caches.open(CACHE_NAME);
	const todo = await missing(cache, await fileList());
	const total = todo.reduce((sum, f) => sum + f.size, 0) || 1;
	let done = 0;

	for (const { url } of todo) {
		const response = await fetch(url);
		if (!response.ok || response.redirected) throw new Error("download blocked, reload the page and try again");
		const reader = response.body.getReader();
		const chunks = [];
		for (;;) {
			const { done: finished, value } = await reader.read();
			if (finished) break;
			chunks.push(value);
			done += value.length;
			onProgress(Math.min(99, Math.round((done / total) * 100)));
		}
		const type = response.headers.get("content-type") || "application/octet-stream";
		await cache.put(url, new Response(new Blob(chunks), { headers: { "content-type": type } }));
	}
	// Ask the browser not to evict these files when space runs low
	await navigator.storage?.persist?.();
}
