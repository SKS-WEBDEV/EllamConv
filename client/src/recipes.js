const MAX_SAVED_RECIPES = 20;

export const recipes = [
	{
		id: "email-attachment",
		name: "Email Attachment",
		category: "data",
		target: "zip",
		options: {},
		description: "Compress files for email attachment",
	},
	{
		id: "website-image",
		name: "Website Image",
		category: "image",
		target: "webp",
		options: { quality: 0.85 },
		description: "Optimize images for web use",
	},
	{
		id: "voice-recording",
		name: "Voice Recording",
		category: "media",
		target: "mp3",
		options: { bitrate: "128k" },
		description: "Extract audio as MP3",
	},
];

export function validateRecipe(recipe) {
	if (!recipe || !recipe.id || !recipe.name) {
		return { valid: false, error: "recipe must have id and name" };
	}
	const validCategories = ["image", "media", "data", "document", "archive"];
	if (!validCategories.includes(recipe.category)) {
		return { valid: false, error: "unknown category" };
	}
	if (!recipe.target) {
		return { valid: false, error: "target is required" };
	}
	return { valid: true };
}

export function saveRecipe(recipe, saved) {
	const validation = validateRecipe(recipe);
	if (!validation.valid) {
		return { ok: false, error: validation.error, saved };
	}
	const updated = [...saved];
	const existing = updated.findIndex((r) => r.id === recipe.id);
	if (existing !== -1) {
		updated[existing] = recipe;
	} else if (updated.length >= MAX_SAVED_RECIPES) {
		return { ok: false, error: `max ${MAX_SAVED_RECIPES} saved recipes`, saved };
	} else {
		updated.push(recipe);
	}
	return { ok: true, saved: updated };
}

export function getSavedRecipes(stored) {
	if (!stored) {
		return [];
	}
	try {
		const parsed = JSON.parse(stored);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
