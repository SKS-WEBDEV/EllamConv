import { describe, expect, it } from "vitest";
import {
	convertCsvToJson,
	convertCsvToTsv,
	convertJsonlToJson,
	convertJsonToCsv,
	convertJsonToJsonl,
	convertJsonToYaml,
	convertTsvToCsv,
	convertYamlToJson,
} from "./data-conversion.js";

describe("data-conversion", () => {
	describe("JSON ↔ CSV", () => {
		it("converts JSON array to CSV", () => {
			const { output } = convertJsonToCsv([
				{ name: "A", age: 1 },
				{ name: "B", age: 2 },
			]);
			expect(output).toContain("name,age");
			expect(output).toContain("A,1");
			expect(output).toContain("B,2");
		});

		it("returns empty CSV for empty array", () => {
			const { output } = convertJsonToCsv([]);
			expect(output).toBe("");
		});

		it("converts CSV back to JSON", () => {
			const csv = "name,age\nA,1\nB,2\n";
			const { output } = convertCsvToJson(csv);
			expect(output).toEqual([
				{ name: "A", age: "1" },
				{ name: "B", age: "2" },
			]);
		});

		it("throws on invalid CSV", () => {
			expect(() => convertCsvToJson("")).toThrow();
		});
	});

	describe("JSON ↔ YAML", () => {
		it("converts JSON to YAML", () => {
			const { output } = convertJsonToYaml({ name: "A", age: 1 });
			expect(output).toContain("name: A");
			expect(output).toContain("age: 1");
		});

		it("converts YAML back to JSON", () => {
			const yaml = "name: A\nage: 1\n";
			const { output } = convertYamlToJson(yaml);
			expect(output).toEqual({ name: "A", age: 1 });
		});

		it("throws on invalid YAML", () => {
			expect(() => convertYamlToJson(": invalid: yaml:")).toThrow();
		});
	});

	describe("JSON ↔ JSONL", () => {
		it("converts JSON array to JSONL", () => {
			const { output } = convertJsonToJsonl([{ a: 1 }, { b: 2 }]);
			const lines = output.trim().split("\n");
			expect(lines).toHaveLength(2);
			expect(JSON.parse(lines[0])).toEqual({ a: 1 });
			expect(JSON.parse(lines[1])).toEqual({ b: 2 });
		});

		it("converts JSONL back to JSON array", () => {
			const jsonl = '{ "a": 1 }\n{ "b": 2 }\n';
			const { output } = convertJsonlToJson(jsonl);
			expect(output).toEqual([{ a: 1 }, { b: 2 }]);
		});

		it("reports the failing line on bad JSONL", () => {
			expect(() => convertJsonlToJson('{ "a": 1 }\n{ invalid\n')).toThrow(/line 2/);
		});
	});

	describe("CSV ↔ TSV", () => {
		it("converts CSV to TSV", () => {
			const { output } = convertCsvToTsv("a,b\n1,2\n");
			expect(output).toBe("a\tb\n1\t2\n");
		});

		it("converts TSV back to CSV", () => {
			const { output } = convertTsvToCsv("a\tb\n1\t2\n");
			expect(output).toBe("a,b\n1,2\n");
		});
	});
});
