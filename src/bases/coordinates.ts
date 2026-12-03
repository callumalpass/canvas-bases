export interface PlaneOrigin {
	left: number;
	top: number;
}

export interface PlanePoint {
	x: number;
	y: number;
}

export function getPlanePointFromClient(
	clientX: number,
	clientY: number,
	origin: PlaneOrigin,
	zoom: number,
	panX = 0,
	panY = 0
): PlanePoint {
	return {
		x: (clientX - origin.left - panX) / zoom,
		y: (clientY - origin.top - panY) / zoom,
	};
}
