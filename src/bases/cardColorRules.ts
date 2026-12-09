import type { BasesViewConfig, Value } from "obsidian";
import { VIEW_CONFIG_KEYS } from "../constants";
import { normalizeCanvasNodeColor } from "../canvas/colors";

/**
 * A "color by property" rule: a card takes the color mapped to the value of
 * `property`. Values without a mapping use `fallback`, when one is set.
 */
export interface CardColorRule {
	property: string;
	mappings: Map<string, string>;
	fallback?: string;
}

/** Obsidian's canvas palette, in order, so people can write names instead of numbers. */
const COLOR_NAMES: Record<string, string> = {
	red: "1",
	orange: "2",
	yellow: "3",
	green: "4",
	cyan: "5",
	purple: "6",
};

/**
 * Accepts a canvas palette number (1-6), a palette name (red, orange, yellow,
 * green, cyan, purple), or a `#rrggbb` color.
 */
export function normalizeRuleColor(value: unknown): string | undefined {
	if (typeof value !== "string") return undefined;

	const text = value.trim();
	return normalizeCanvasNodeColor(COLOR_NAMES[text.toLowerCase()] ?? text);
}

export function normalizeRuleValue(value: string): string {
	return value.trim().toLowerCase();
}

/**
 * Parses mapping lines of the form `value = color`. The last `=` separates the
 * value from the color, so values may contain `=`. Lines without a valid color
 * are ignored; for a repeated value the first line wins.
 */
export function parseCardColorMappings(lines: unknown): Map<string, string> {
	const mappings = new Map<string, string>();
	if (!Array.isArray(lines)) return mappings;

	for (const line of lines) {
		if (typeof line !== "string") continue;

		const separator = line.lastIndexOf("=");
		if (separator < 0) continue;

		const value = normalizeRuleValue(line.slice(0, separator));
		const color = normalizeRuleColor(line.slice(separator + 1));
		if (!value || !color || mappings.has(value)) continue;

		mappings.set(value, color);
	}

	return mappings;
}

export function readCardColorRule(config: BasesViewConfig | undefined): CardColorRule | null {
	if (!config) return null;

	const property = config.get(VIEW_CONFIG_KEYS.cardColorProperty);
	if (typeof property !== "string" || !property.trim()) return null;

	return {
		property: property.trim(),
		mappings: parseCardColorMappings(config.get(VIEW_CONFIG_KEYS.cardColorMap)),
		fallback: normalizeRuleColor(config.get(VIEW_CONFIG_KEYS.cardColorFallback)),
	};
}

/**
 * Resolves the card color for a property value. For a list value the first
 * item that has a mapping decides. An empty value uses the fallback color.
 */
export function resolveCardColor(
	rule: CardColorRule,
	value: Value | null | undefined
): string | undefined {
	for (const text of collectValueTexts(value)) {
		const color = rule.mappings.get(normalizeRuleValue(text));
		if (color) return color;
	}

	return rule.fallback;
}

interface ListLikeValue {
	length: () => number;
	get: (index: number) => Value;
}

function collectValueTexts(value: Value | null | undefined): string[] {
	if (!value) return [];

	const list = value as unknown as Partial<ListLikeValue>;
	if (typeof list.length === "function" && typeof list.get === "function") {
		const texts: string[] = [];
		for (let index = 0; index < list.length(); index += 1) {
			texts.push(...collectValueTexts(list.get(index)));
		}
		return texts;
	}

	const text = value.toString().trim();
	return text ? [text] : [];
}
