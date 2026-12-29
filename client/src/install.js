// The browser can fire its install event before React mounts, so capture it at load.
let deferred = null;
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

if (typeof window !== "undefined") {
	window.addEventListener("beforeinstallprompt", (event) => {
		event.preventDefault();
		deferred = event;
		notify();
	});
	window.addEventListener("appinstalled", () => {
		deferred = null;
		notify();
	});
}

export const canPrompt = () => deferred !== null;

export function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export async function promptInstall() {
	const event = deferred;
	if (!event) return;
	deferred = null; // an install event can only be used once
	await event.prompt();
	await event.userChoice;
	notify();
}

export const isInstalled = () =>
	window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;

// iPhone and iPad have no install event; people add the app from the Share menu.
export const isIos = () =>
	/iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
