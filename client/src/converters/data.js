import * as XLSX from "xlsx";
import Papa from "papaparse";
import {
	convertCsvToJson,
	convertJsonlToJson,
	convertJsonToJsonl,
	convertJsonToYaml,
	convertYamlToJson,
} from "../data-conversion.js";

const MIME = {
	json: "application/json",
	jsonl: "application/x-ndjson",
	yaml: "application/yaml",
	csv: "text/csv",
	tsv: "text/tab-separated-values",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

async function parse(file, ext) {
	if (ext === "xlsx" || ext === "xls") {
		const book = XLSX.read(await file.arrayBuffer(), { type: "array" });
		return XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]], { defval: "" });
	}
	const text = (await file.text()).replace(/^\uFEFF/, "");
	if (ext === "json") return JSON.parse(text);
	if (ext === "jsonl") return convertJsonlToJson(text).output;
	if (ext === "yaml" || ext === "yml") return convertYamlToJson(text).output;
	if (ext === "tsv") {
		const result = Papa.parse(text, { header: true, delimiter: "\t", skipEmptyLines: true });
		if (result.errors.length) throw new Error(`TSV parse error: ${result.errors[0].message}`);
		return result.data;
	}
	return convertCsvToJson(text).output;
}

// Table formats need a list of flat records.
function toRows(data) {
	const rows = Array.isArray(data) ? data : [data];
	if (!rows.every((row) => row && typeof row === "object" && !Array.isArray(row))) {
		throw new Error("table output needs an object or a list of objects");
	}
	return rows.map((row) =>
		Object.fromEntries(
			Object.entries(row).map(([k, v]) => [k, v && typeof v === "object" ? JSON.stringify(v) : v]),
		),
	);
}

// Excel forbids these characters and names over 31 characters
const sheetName = (name) => String(name || "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1";

export async function convertData(file, ext, target, settings = {}) {
	const data = await parse(file, ext);
	let output;

	if (target === "json") output = JSON.stringify(data, null, Number(settings.indent ?? 2));
	else if (target === "jsonl") output = convertJsonToJsonl(Array.isArray(data) ? data : [data]).output;
	else if (target === "yaml") output = convertJsonToYaml(data).output;
	else {
		const rows = toRows(data);
		const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
		if (target === "xlsx") {
			const book = XLSX.utils.book_new();
			XLSX.utils.book_append_sheet(book, XLSX.utils.json_to_sheet(rows, { header: columns }), sheetName(settings.sheetName));
			output = XLSX.write(book, { bookType: "xlsx", type: "array" });
		} else {
			output = Papa.unparse(rows, { columns, delimiter: target === "tsv" ? "\t" : (settings.delimiter ?? ",") });
		}
	}

	return new Blob([output], { type: MIME[target] });
}
