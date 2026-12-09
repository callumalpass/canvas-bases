export interface PinchPoint {
	x: number;
	y: number;
}

export interface PinchMetrics {
	distance: number;
	center: PinchPoint;
}

/** Zoom change per pixel of wheel delta for a trackpad pinch (a wheel event with `ctrlKey`). */
const WHEEL_PINCH_SENSITIVITY = 0.01;
/** Bounds one wheel event's effect so a mouse wheel notch with Ctrl held does not jump. */
const MAX_WHEEL_PINCH_DELTA = 40;
const WHEEL_LINE_HEIGHT_PIXELS = 16;
const DOM_DELTA_LINE = 1;

/**
 * The zoom after one wheel event of a trackpad pinch. The change is
 * proportional to the current zoom, so a pinch feels the same at any zoom level.
 */
export function getWheelPinchZoom(
	currentZoom: number,
	deltaY: number,
	deltaMode = 0
): number {
	const pixels = deltaMode === DOM_DELTA_LINE ? deltaY * WHEEL_LINE_HEIGHT_PIXELS : deltaY;
	const delta = Math.max(-MAX_WHEEL_PINCH_DELTA, Math.min(MAX_WHEEL_PINCH_DELTA, pixels));

	return currentZoom * Math.exp(-delta * WHEEL_PINCH_SENSITIVITY);
}

export function getPinchMetrics(first: PinchPoint, second: PinchPoint): PinchMetrics {
	return {
		distance: Math.hypot(second.x - first.x, second.y - first.y),
		center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
	};
}

/** The zoom for a two-finger pinch: the start zoom scaled by how far the fingers moved apart. */
export function getTouchPinchZoom(
	startZoom: number,
	startDistance: number,
	distance: number
): number {
	if (startDistance <= 0) return startZoom;

	return startZoom * (distance / startDistance);
}
