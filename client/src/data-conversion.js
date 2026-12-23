import Papa from "papaparse";
import YAML from "yaml";

export function convertJsonToCsv(data) {
	if (!Array.isArray(data)) {
		throw new Error("input must be an array");
	}
	if (data.length === 0) {
		return { output: "", warnings: [] };
	}
	const csv = Papa.unparse(data);
	return { output: csv, warnings: [] };
}

export function convertCsvToJson(text) {
	if (!text || !text.trim()) {
		throw new Error("empty CSV input");
	}
	const result = Papa.parse(text, { header: true, skipEmptyLines: true });
	if (result.errors.length > 0) {
		throw new Error(`CSV parse error: ${result.errors[0].message}`);
	}
	return { output: result.data, warnings: [] };
}

export function convertJsonToYaml(data) {
	return { output: YAML.stringify(data), warnings: [] };
}

export function convertYamlToJson(text) {
	if (!text || !text.trim()) {
		throw new Error("empty YAML input");
	}
	try {
		return { output: YAML.parse(text), warnings: [] };
	} catch (err) {
		throw new Error(`YAML parse error: ${err.message}`);
	}
}

export function convertJsonToJsonl(data) {
	if (!Array.isArray(data)) {
		throw new Error("input must be an array");
	}
	const output = data.map((row) => JSON.stringify(row)).join("\n");
	return { output, warnings: [] };
}

export function convertJsonlToJson(text) {
	if (!text || !text.trim()) {
		throw new Error("empty JSONL input");
	}
	const lines = text.trim().split("\n");
	const result = [];
	lines.forEach((line, index) => {
		const trimmed = line.trim();
		if (!trimmed) return;
		try {
			result.push(JSON.parse(trimmed));
		} catch (err) {
			throw new Error(`invalid JSON on line ${index + 1}: ${err.message}`);
		}
	});
	return { output: result, warnings: [] };
}

export function convertCsvToTsv(text) {
	const { output } = convertCsvToJson(text);
	const rows = [Object.keys(output[0] || {}), ...output.map((r) => Object.values(r))];
	const tsv = rows.map((row) => row.join("\t")).join("\n") + "\n";
	return { output: tsv, warnings: [] };
}

export function convertTsvToCsv(text) {
	if (!text || !text.trim()) {
		throw new Error("empty TSV input");
	}
	const lines = text.trim().split("\n");
	const headers = lines[0].split("\t");
	const rows = lines.slice(1).map((line) => line.split("\t"));
	const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n") + "\n";
	return { output: csv, warnings: [] };
}
