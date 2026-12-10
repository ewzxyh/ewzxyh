import type { Dispatch, SetStateAction } from "react";
import { type Layout, nameOf, type Point, type Target } from "./measure";
import { clamp, easeInOutCubic } from "./util";

export interface Act<S> {
	put(patch: Partial<S> | ((s: S) => Partial<S>)): void;
	wait(ms: number): Promise<void>;
	move(to: Target, opts?: { duration?: number }): Promise<void>;
	click(to?: Target): Promise<void>;
	mark(name: string): void;
	readonly signal: AbortSignal;
	readonly layout: Layout;
}

export type Script<S> = (act: Act<S>) => Promise<void>;

export class Stopped extends Error {}

type Ref<T> = { current: T };

export interface ActEnv<S> {
	rootRef: { readonly current: HTMLDivElement | null };
	cursorRef: { readonly current: HTMLDivElement | null };
	pos: Ref<Point>;
	hovered: Ref<Element | null>;
	layout: Layout;
	resolve: (t: Target) => Point;
	place: (p: Point) => void;
	setState: Dispatch<SetStateAction<S>>;
}

export function createAct<S>(signal: AbortSignal, env: ActEnv<S>): Act<S> {
	const { rootRef, cursorRef, pos, hovered, layout, resolve, place, setState } =
		env;

	const check = () => {
		if (signal.aborted) throw new Stopped();
	};

	const wait = (ms: number) =>
		new Promise<void>((res, rej) => {
			if (signal.aborted) {
				rej(new Stopped());
				return;
			}
			const abort = () => {
				clearTimeout(id);
				signal.removeEventListener("abort", abort);
				rej(new Stopped());
			};
			const id = setTimeout(() => {
				signal.removeEventListener("abort", abort);
				if (signal.aborted) rej(new Stopped());
				else res();
			}, ms);
			signal.addEventListener("abort", abort, { once: true });
		});

	const own = (release: () => void) => {
		let live = true;
		const done = () => {
			if (!live) return;
			live = false;
			signal.removeEventListener("abort", done);
			release();
		};
		signal.addEventListener("abort", done, { once: true });
		return done;
	};

	const tween = (ms: number, step: (t: number) => void) =>
		new Promise<void>((res, rej) => {
			if (signal.aborted) {
				rej(new Stopped());
				return;
			}
			const start = performance.now();
			let frameId = 0;
			const abort = () => {
				cancelAnimationFrame(frameId);
				signal.removeEventListener("abort", abort);
				rej(new Stopped());
			};
			signal.addEventListener("abort", abort, { once: true });
			const tick = () => {
				if (signal.aborted) {
					abort();
					return;
				}
				const t = Math.min(1, (performance.now() - start) / ms);
				step(t);
				if (t === 1) {
					signal.removeEventListener("abort", abort);
					res();
				} else {
					frameId = requestAnimationFrame(tick);
				}
			};
			tick();
		});

	const chain = (el: Element | null) => {
		const out: Element[] = [];
		for (let n = el; n && n !== rootRef.current; n = n.parentElement) {
			if (n.hasAttribute("data-target")) out.push(n);
		}
		return out;
	};

	const hover = (el: Element | null) => {
		if (hovered.current === el) return;
		const next = chain(el);
		const nextSet = new Set(next);
		for (const n of chain(hovered.current)) {
			if (!nextSet.has(n)) n.removeAttribute("data-hover");
		}
		for (const n of next) {
			n.setAttribute("data-hover", "");
		}
		hovered.current = el;
	};

	const targetEl = (t: Target) => {
		const name = nameOf(t);
		return name === null
			? null
			: (rootRef.current?.querySelector(`[data-target="${name}"]`) ?? null);
	};

	const a: Act<S> = {
		get signal() {
			return signal;
		},
		put(patch) {
			if (!signal.aborted) {
				setState((s) => ({
					...s,
					...(typeof patch === "function" ? patch(s) : patch),
				}));
			}
		},
		async wait(ms) {
			check();
			await wait(ms);
		},
		async move(to, opts) {
			check();
			const from = { ...pos.current };
			const end = resolve(to);
			const dist = Math.hypot(end.x - from.x, end.y - from.y);
			if (dist < 0.5) {
				hover(targetEl(to));
				return;
			}
			const destSet = new Set(chain(targetEl(to)));
			hover(chain(hovered.current).find((n) => destSet.has(n)) ?? null);
			const ms = opts?.duration ?? clamp(260 + dist * 0.9, 300, 650);
			const bow = Math.min(dist * 0.08, 24);
			const nx = -(end.y - from.y) / dist;
			const ny = (end.x - from.x) / dist;
			await tween(ms, (t) => {
				const e = easeInOutCubic(t);
				const lift = Math.sin(Math.PI * e) * bow;
				place({
					x: from.x + (end.x - from.x) * e + nx * lift,
					y: from.y + (end.y - from.y) * e + ny * lift,
				});
			});
			check();
			hover(targetEl(to));
		},
		async click(to) {
			check();
			if (to !== undefined) {
				await a.move(to);
				await wait(120);
			}
			check();
			const el = to !== undefined ? targetEl(to) : hovered.current;
			const cursorEl = cursorRef.current;
			const release = own(() => {
				cursorEl?.removeAttribute("data-pressed");
				el?.removeAttribute("data-pressed");
			});
			try {
				cursorEl?.setAttribute("data-pressed", "true");
				el?.setAttribute("data-pressed", "");
				await wait(100);
				check();
				cursorEl?.removeAttribute("data-pressed");
				el?.removeAttribute("data-pressed");
			} finally {
				release();
			}
		},
		mark(name) {
			if (!signal.aborted) rootRef.current?.setAttribute("data-mark", name);
		},
		layout,
	};

	for (const k of Object.keys(a) as (keyof Act<S>)[]) {
		const fn = a[k];
		if (typeof fn !== "function") continue;
		(a as unknown as Record<string, unknown>)[k] = (...args: unknown[]) => {
			const out = (fn as (...x: unknown[]) => unknown).apply(a, args);
			if (out instanceof Promise) {
				out.catch((e) => {
					if (!(e instanceof Stopped)) console.error("[stageshow]", e);
				});
			}
			return out;
		};
	}

	return a;
}
