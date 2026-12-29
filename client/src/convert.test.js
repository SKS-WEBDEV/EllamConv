import { describe, expect, it } from "vitest";
import { convertData } from "./converters/data.js";
import { outputName, targetsFor } from "./formats.js";

const file = (text) => ({ text: async () => text });

describe("formats", () => {
	it("offers only real targets", () => {
		expect(targetsFor("song.MP3")).not.toContain("mp4");
		expect(targetsFor("a.docx")).toEqual([]);
		expect(outputName("photo.png", "jpeg")).toBe("photo.jpg");
	});
});

describe("data conversion", () => {
	it("keeps every column and quotes values in CSV", async () => {
		const blob = await convertData(file('[{"a":1},{"a":2,"b":"x,y"}]'), "json", "csv");
		expect((await blob.text()).replace(/\r/g, "")).toBe('a,b\n1,\n2,"x,y"');
	});

	it("converts TSV to JSON", async () => {
		const blob = await convertData(file("a\tb\n1\t2\n"), "tsv", "json");
		expect(JSON.parse(await blob.text())).toEqual([{ a: "1", b: "2" }]);
	});
});
