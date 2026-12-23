import { describe, expect, it } from "vitest";
import { getSavedRecipes, recipes, saveRecipe, validateRecipe } from "./recipes.js";

describe("recipes", () => {
	it("provides built-in recipes", () => {
		expect(recipes).toBeInstanceOf(Array);
		expect(recipes.length).toBeGreaterThan(0);
		const email = recipes.find((r) => r.id === "email-attachment");
		expect(email).toBeDefined();
		expect(email.category).toBe("data");
	});

	describe("validateRecipe", () => {
		it("accepts a valid recipe", () => {
			const result = validateRecipe({
				id: "test-recipe",
				name: "Test",
				category: "image",
				target: "png",
				options: { quality: 0.85 },
			});
			expect(result.valid).toBe(true);
		});

		it("rejects unknown category", () => {
			const result = validateRecipe({
				id: "bad",
				name: "Bad",
				category: "not-a-category",
				target: "png",
				options: {},
			});
			expect(result.valid).toBe(false);
			expect(result.error).toContain("category");
		});

		it("rejects missing target", () => {
			const result = validateRecipe({
				id: "bad",
				name: "Bad",
				category: "image",
				target: "",
				options: {},
			});
			expect(result.valid).toBe(false);
		});

		it("rejects too many saved recipes (max 20) via saveRecipe", () => {
			const existing = Array.from({ length: 20 }, (_, i) => ({
				id: `r${i}`,
				name: `Recipe ${i}`,
				category: "image",
				target: "png",
				options: {},
			}));
			const result = saveRecipe(
				{ id: "r21", name: "Recipe 21", category: "image", target: "png", options: {} },
				existing,
			);
			expect(result.ok).toBe(false);
			expect(result.error).toContain("20");
		});
	});
});
