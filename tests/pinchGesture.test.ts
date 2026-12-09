import { describe, expect, it } from "vitest";
import {
	getPinchMetrics,
	getTouchPinchZoom,
	getWheelPinchZoom,
} from "../src/bases/pinchGesture";

describe("getWheelPinchZoom", () => {
	it("zooms in when the fingers spread (negative delta) and out when they close", () => {
		expect(getWheelPinchZoom(1, -10)).toBeGreaterThan(1);
		expect(getWheelPinchZoom(1, 10)).toBeLessThan(1);
	});

	it("is proportional to the current zoom", () => {
		const atOne = getWheelPinchZoom(1, -10);
		const atHalf = getWheelPinchZoom(0.5, -10);

		expect(atHalf / 0.5).toBeCloseTo(atOne / 1);
	});

	it("keeps small deltas from being lost", () => {
		expect(getWheelPinchZoom(1, -0.5)).toBeGreaterThan(1);
	});

	it("limits the effect of one large event", () => {
		expect(getWheelPinchZoom(1, 1000)).toBe(getWheelPinchZoom(1, 40));
		expect(getWheelPinchZoom(1, -1000)).toBe(getWheelPinchZoom(1, -40));
	});

	it("treats line-based deltas as lines of pixels", () => {
		expect(getWheelPinchZoom(1, -1, 1)).toBe(getWheelPinchZoom(1, -16, 0));
	});
});

describe("getPinchMetrics", () => {
	it("returns the distance and midpoint of two points", () => {
		expect(getPinchMetrics({ x: 0, y: 0 }, { x: 6, y: 8 })).toEqual({
			distance: 10,
			center: { x: 3, y: 4 },
		});
	});
});

describe("getTouchPinchZoom", () => {
	it("scales the start zoom by the change in finger distance", () => {
		expect(getTouchPinchZoom(1, 100, 200)).toBe(2);
		expect(getTouchPinchZoom(0.8, 100, 50)).toBeCloseTo(0.4);
	});

	it("keeps the start zoom when the start distance is zero", () => {
		expect(getTouchPinchZoom(1.5, 0, 80)).toBe(1.5);
	});
});
