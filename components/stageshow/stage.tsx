import {
	type ReactNode,
	type RefObject,
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import "./stage.css";
import { createAct, type Script, Stopped } from "./act";
import { Cursor } from "./cursor";
import {
	EMPTY,
	type Layout,
	nameOf,
	type Point,
	type Rect,
	rectOf,
	sameRects,
	stageSpace,
	type Target,
	targetRectOf,
} from "./measure";
import { StillContext, useReducedMotion } from "./reduced-motion";

interface StageProps<S> {
	width: number;
	height: number;
	initial?: S;
	script?: Script<S>;
	poster?: S;
	cursor?: { at: Target };
	compact?: { below: number; width: number; height: number };
	className?: string;
	children: (s: S, rect: (name: string) => Rect, layout: Layout) => ReactNode;
}

const NONE = {};

function useStageFit(
	fitRef: RefObject<HTMLDivElement | null>,
	width: number,
	compact?: { below: number; width: number; height: number },
) {
	const [fit, setFit] = useState<{
		layout: Layout;
		scale: number;
		inset: number;
	}>({
		layout: "wide",
		scale: 1,
		inset: 0,
	});
	const compactBelow = compact?.below;
	const compactWidth = compact?.width;

	useLayoutEffect(() => {
		const el = fitRef.current;
		if (!el) return;
		const measure = () => {
			const w = el.clientWidth;
			if (!w) return;
			const nextLayout: Layout =
				compactBelow !== undefined &&
				compactWidth !== undefined &&
				w < compactBelow
					? "compact"
					: "wide";
			const dw =
				nextLayout === "compact" && compactWidth !== undefined
					? compactWidth
					: width;
			const nextScale = Math.min(1, w / dw);
			const nextInset = Math.max(0, (w - dw * nextScale) / 2);
			setFit((prev) =>
				prev.layout === nextLayout &&
				prev.scale === nextScale &&
				prev.inset === nextInset
					? prev
					: { layout: nextLayout, scale: nextScale, inset: nextInset },
			);
		};
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, [fitRef, width, compactBelow, compactWidth]);

	return fit;
}

function useStageTargets(
	rootRef: RefObject<HTMLDivElement | null>,
	scaleRef: RefObject<number>,
) {
	const [rects, setRects] = useState<Record<string, Rect>>({});
	const frameRef = useRef(0);

	const scheduleMeasure = useCallback(() => {
		if (frameRef.current) return;
		frameRef.current = requestAnimationFrame(() => {
			frameRef.current = 0;
			const root = rootRef.current;
			if (!root) return;
			const targets = root.querySelectorAll<HTMLElement>("[data-target]");
			if (!targets.length) return;
			const space = stageSpace(root, scaleRef.current);
			const next: Record<string, Rect> = {};
			for (const el of targets) {
				const name = el.dataset.target;
				if (name) next[name] = targetRectOf(root, el, scaleRef.current, space);
			}
			setRects((prev) => (sameRects(prev, next) ? prev : next));
		});
	}, [rootRef, scaleRef]);

	useLayoutEffect(() => {
		scheduleMeasure();
	});

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		root.addEventListener("transitionend", scheduleMeasure);
		root.addEventListener("animationend", scheduleMeasure);
		return () => {
			cancelAnimationFrame(frameRef.current);
			frameRef.current = 0;
			root.removeEventListener("transitionend", scheduleMeasure);
			root.removeEventListener("animationend", scheduleMeasure);
		};
	}, [rootRef, scheduleMeasure]);

	return useCallback((name: string) => rects[name] ?? EMPTY, [rects]);
}

function useStagePlacing(
	rootRef: RefObject<HTMLDivElement | null>,
	layout: Layout,
) {
	useLayoutEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		root.setAttribute("data-placing", layout);
		let live = true;
		let frame = 0;
		const release = () => {
			frame = requestAnimationFrame(() => {
				frame = requestAnimationFrame(() => {
					if (live) root.removeAttribute("data-placing");
				});
			});
		};
		if (!document.fonts || document.fonts.status === "loaded") {
			release();
		} else {
			document.fonts.ready.then(() => {
				if (live) release();
			});
		}
		return () => {
			live = false;
			cancelAnimationFrame(frame);
		};
	}, [rootRef, layout]);
}

export function Stage<S extends object>({
	width,
	height,
	initial = NONE as S,
	script,
	poster,
	cursor,
	compact,
	className,
	children,
}: StageProps<S>) {
	const fitRef = useRef<HTMLDivElement>(null);
	const rootRef = useRef<HTMLDivElement>(null);
	const cursorRef = useRef<HTMLDivElement>(null);
	const reduced = useReducedMotion();
	const still = !script || reduced;

	const { layout, scale, inset } = useStageFit(fitRef, width, compact);
	const designW = layout === "compact" && compact ? compact.width : width;
	const designH = layout === "compact" && compact ? compact.height : height;

	const [state, setState] = useState<S>(() =>
		still && poster ? poster : initial,
	);
	const scaleRef = useRef(scale);
	const layoutRef = useRef(layout);
	const cursorAtRef = useRef(cursor?.at);
	const initialRef = useRef(initial);
	const pos = useRef<Point>({ x: 0, y: 0 });
	const hovered = useRef<Element | null>(null);
	const active = useRef(0);
	const loopAt = useRef(0);
	const moved = useRef(false);
	const firstMove = useRef<number | null>(null);

	useLayoutEffect(() => {
		scaleRef.current = scale;
		layoutRef.current = layout;
		cursorAtRef.current = cursor?.at;
		initialRef.current = initial;
	});

	const rectFor = useStageTargets(rootRef, scaleRef);
	useStagePlacing(rootRef, layout);

	const place = useCallback((p: Point) => {
		if (
			loopAt.current &&
			!moved.current &&
			Math.hypot(p.x - pos.current.x, p.y - pos.current.y) > 0.5
		) {
			moved.current = true;
			if (firstMove.current === null) {
				firstMove.current = performance.now() - loopAt.current;
			}
		}
		pos.current = p;
		active.current = performance.now();
		const el = cursorRef.current;
		if (!el) return;
		el.style.transform = `translate(${p.x}px, ${p.y}px)`;
		el.removeAttribute("data-idle");
	}, []);

	const resolve = useCallback(
		(t: Target, activeLayout?: Layout, activeScale?: number): Point => {
			const currentLayout = activeLayout ?? layoutRef.current;
			const currentScale = activeScale ?? scaleRef.current;
			const target =
				typeof t === "object" && t !== null && "wide" in t
					? currentLayout === "compact"
						? t.compact
						: t.wide
					: t;
			const name = nameOf(target);
			if (name === null) return target as Point;
			const root = rootRef.current;
			const el = root?.querySelector<HTMLElement>(`[data-target="${name}"]`);
			if (!root || !el) return pos.current;
			const r = rectOf(root, el, currentScale);
			const f =
				typeof target === "string"
					? { x: 0.5, y: 0.5 }
					: {
							x: (target as { x?: number }).x ?? 0.5,
							y: (target as { y?: number }).y ?? 0.5,
						};
			return { x: r.x + r.width * f.x, y: r.y + r.height * f.y };
		},
		[],
	);

	const hasCursor = Boolean(cursor);

	useLayoutEffect(() => {
		if (hasCursor && cursorAtRef.current && !loopAt.current) {
			place(resolve(cursorAtRef.current, layout, scale));
		}
	}, [hasCursor, scale, layout, place, resolve]);

	useEffect(() => {
		const stage = rootRef.current;
		const fitEl = fitRef.current;
		if (!stage || !fitEl) return;
		if (still || !script) {
			stage.removeAttribute("data-offscreen");
			return;
		}

		let ctrl: AbortController | null = null;
		let onScreen = false;
		let idleTimer = 0;
		let revealTimer = 0;
		let resetFrame = 0;
		const LEAD = 1200;
		const IDLE = 4000;

		const reset = () => {
			cancelAnimationFrame(resetFrame);
			setState(initialRef.current);
			for (const el of stage.querySelectorAll("[data-hover],[data-pressed]")) {
				el.removeAttribute("data-hover");
				el.removeAttribute("data-pressed");
			}
			stage.removeAttribute("data-mark");
			cursorRef.current?.removeAttribute("data-pressed");
			hovered.current = null;
			if (hasCursor && cursorAtRef.current) {
				resetFrame = requestAnimationFrame(() => {
					if (cursorAtRef.current) place(resolve(cursorAtRef.current));
				});
			}
		};

		const unwatchIdle = () => {
			window.clearInterval(idleTimer);
			window.clearTimeout(revealTimer);
			loopAt.current = 0;
			cursorRef.current?.removeAttribute("data-idle");
		};

		const watchIdle = () => {
			window.clearInterval(idleTimer);
			if (!hasCursor) return;
			active.current = performance.now();
			idleTimer = window.setInterval(() => {
				const el = cursorRef.current;
				if (!el) return;
				const now = performance.now();
				if (!moved.current) {
					if (firstMove.current === null && now - active.current > LEAD) {
						el.setAttribute("data-idle", "");
					}
					return;
				}
				if (
					el.hasAttribute("data-pressed") ||
					stage.querySelector("[data-hover]")
				) {
					active.current = now;
				} else if (now - active.current > IDLE) {
					el.setAttribute("data-idle", "");
				}
			}, 150);
		};

		const beginLoop = () => {
			loopAt.current = performance.now();
			moved.current = false;
			window.clearTimeout(revealTimer);
			const el = cursorRef.current;
			const wait = firstMove.current;
			if (!el || wait === null || wait <= LEAD) return;
			el.setAttribute("data-idle", "");
			revealTimer = window.setTimeout(
				() => el.removeAttribute("data-idle"),
				wait - 400,
			);
		};

		const start = () => {
			if (ctrl || !onScreen || document.hidden) return;
			cancelAnimationFrame(resetFrame);
			if (hasCursor && cursorAtRef.current) place(resolve(cursorAtRef.current));
			ctrl = new AbortController();
			const { signal } = ctrl;
			watchIdle();
			const act = createAct<S>(signal, {
				rootRef,
				cursorRef,
				pos,
				hovered,
				layout,
				resolve,
				place,
				setState,
			});
			const runLoop = () => {
				beginLoop();
				script(act).then(
					() => {
						if (!signal.aborted) runLoop();
					},
					(e) => {
						if (e instanceof Stopped) return;
						console.error("[stageshow]", e);
						ctrl = null;
						unwatchIdle();
					},
				);
			};
			runLoop();
		};

		const stop = () => {
			unwatchIdle();
			if (!ctrl) return;
			ctrl.abort();
			ctrl = null;
			reset();
		};

		const markOffscreen = () =>
			stage.toggleAttribute("data-offscreen", !onScreen || document.hidden);
		markOffscreen();

		const io = new IntersectionObserver(([entry]) => {
			onScreen = entry.isIntersecting;
			markOffscreen();
			if (onScreen) start();
			else stop();
		});
		io.observe(fitEl);

		const onVisibility = () => {
			markOffscreen();
			if (document.hidden) stop();
			else start();
		};
		document.addEventListener("visibilitychange", onVisibility);

		return () => {
			io.disconnect();
			document.removeEventListener("visibilitychange", onVisibility);
			unwatchIdle();
			ctrl?.abort();
			cancelAnimationFrame(resetFrame);
		};
	}, [still, script, layout, hasCursor, place, resolve]);

	const shownState = still && poster ? poster : state;
	const showCursor = hasCursor && (!script || !still);

	return (
		<div
			className={`ss-fit${className ? ` ${className}` : ""}`}
			ref={fitRef}
			style={{ maxWidth: width, height: designH * scale }}
		>
			<div
				className="ss-stage"
				data-fidelity="standard"
				data-layout={layout}
				data-palette="accent"
				data-still={still || undefined}
				data-theme="light"
				ref={rootRef}
				style={{
					width: designW,
					height: designH,
					marginLeft: inset || undefined,
					transform: `scale(${scale})`,
				}}
			>
				<StillContext.Provider value={still}>
					{children(shownState, rectFor, layout)}
				</StillContext.Provider>
				{showCursor && <Cursor cursorRef={cursorRef} />}
			</div>
		</div>
	);
}
