export const clamp = (v: number, lo: number, hi: number) =>
	Math.min(hi, Math.max(lo, v));

export const easeInOutCubic = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
