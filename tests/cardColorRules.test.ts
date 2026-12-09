import { describe, expect, it } from "vitest";
import type { BasesViewConfig, Value } from "obsidian";
import {
	normalizeRuleColor,
	parseCardColorMappings,
	readCardColorRule,
	resolveCardColor,
	type CardColorRule,
} from "../src/bases/cardColorRules";
import { VIEW_CONFIG_KEYS } from "../src/constants";

describe("normalizeRuleColor", () => {
	it("accepts palette numbers, palette names, and hex colors", () => {
		expect(normalizeRuleColor("4")).toBe("4");
		expect(normalizeRuleColor(" Green ")).toBe("4");
		expect(normalizeRuleColor("purple")).toBe("6");
		expect(normalizeRuleColor("#08B94E")).toBe("#08b94e");
	});

	it("rejects anything else", () => {
		expect(normalizeRuleColor("7")).toBeUndefined();
		expect(normalizeRuleColor("teal")).toBeUndefined();
		expect(normalizeRuleColor("#fff")).toBeUndefined();
		expect(normalizeRuleColor(4)).toBeUndefined();
	});
});

describe("parseCardColorMappings", () => {
	it("parses `value = color` lines and ignores unusable ones", () => {
		const mappings = parseCardColorMappings([
			"Done = green",
			"  In progress=3 ",
			"no separator",
			"Broken = teal",
			" = red",
			"Done = red",
			42,
		]);

		expect([...mappings]).toEqual([
			["done", "4"],
			["in progress", "3"],
		]);
	});

	it("splits on the last equals sign so values may contain one", () => {
		expect(parseCardColorMappings(["a=b = red"]).get("a=b")).toBe("1");
	});

	it("returns an empty map for a missing option", () => {
		expect(parseCardColorMappings(null).size).toBe(0);
	});
});

describe("readCardColorRule", () => {
	it("is absent until a property is chosen", () => {
		expect(readCardColorRule(makeConfig({}))).toBeNull();
		expect(
			readCardColorRule(makeConfig({ [VIEW_CONFIG_KEYS.cardColorProperty]: "  " }))
		).toBeNull();
		expect(readCardColorRule(undefined)).toBeNull();
	});

	it("reads the property, mappings, and fallback from the view config", () => {
		const rule = readCardColorRule(
			makeConfig({
				[VIEW_CONFIG_KEYS.cardColorProperty]: "formula.rating",
				[VIEW_CONFIG_KEYS.cardColorMap]: ["Top = green"],
				[VIEW_CONFIG_KEYS.cardColorFallback]: "yellow",
			})
		);

		expect(rule?.property).toBe("formula.rating");
		expect(rule?.mappings.get("top")).toBe("4");
		expect(rule?.fallback).toBe("3");
	});
});

describe("resolveCardColor", () => {
	const rule: CardColorRule = {
		property: "note.status",
		mappings: new Map([
			["done", "4"],
			["blocked", "1"],
		]),
	};

	it("matches case-insensitively and ignores surrounding whitespace", () => {
		expect(resolveCardColor(rule, makeValue(" DONE "))).toBe("4");
	});

	it("has no color for an unmapped or empty value unless a fallback is set", () => {
		expect(resolveCardColor(rule, makeValue("Waiting"))).toBeUndefined();
		expect(resolveCardColor(rule, null)).toBeUndefined();
		expect(resolveCardColor({ ...rule, fallback: "5" }, makeValue("Waiting"))).toBe("5");
		expect(resolveCardColor({ ...rule, fallback: "5" }, null)).toBe("5");
		expect(resolveCardColor({ ...rule, fallback: "5" }, makeValue("  "))).toBe("5");
	});

	it("uses the first list item that has a mapping", () => {
		expect(
			resolveCardColor(rule, makeList(["Waiting", "Blocked", "Done"]))
		).toBe("1");
	});
});

function makeConfig(values: Record<string, unknown>): BasesViewConfig {
	return { get: (key: string) => values[key] ?? null } as unknown as BasesViewConfig;
}

function makeValue(text: string): Value {
	return { toString: () => text } as unknown as Value;
}

function makeList(items: string[]): Value {
	return {
		toString: () => items.join(", "),
		length: () => items.length,
		get: (index: number) => makeValue(items[index]),
	} as unknown as Value;
}
