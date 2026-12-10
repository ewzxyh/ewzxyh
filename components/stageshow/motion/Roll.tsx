import {
	type CSSProperties,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { useReducedMotion } from "../reduced-motion";
import "./Roll.css";

function measureNodeWidth(node: HTMLElement) {
	return parseFloat(getComputedStyle(node).width) || 0;
}

export function Roll({
	children,
	className,
	style,
}: {
	children: string;
	className?: string;
	style?: CSSProperties;
}) {
	const reduced = useReducedMotion();
	const [view, setView] = useState({
		text: children,
		old: "",
		key: 0,
	});
	const mid = useRef<HTMLSpanElement>(null);
	const prevTextRef = useRef(children);
	const keyRef = useRef(0);
	const fromWidth = useRef<number | null>(null);

	useEffect(() => {
		if (reduced) {
			prevTextRef.current = children;
			return;
		}
		if (prevTextRef.current === children) return;
		const previous = prevTextRef.current;
		prevTextRef.current = children;
		fromWidth.current = mid.current ? measureNodeWidth(mid.current) : null;
		const nextKey = keyRef.current + 1;
		keyRef.current = nextKey;
		let clearId = 0;
		const frameId = requestAnimationFrame(() => {
			setView({ text: children, old: previous, key: nextKey });
			clearId = window.setTimeout(() => {
				setView((curr) => (curr.key === nextKey ? { ...curr, old: "" } : curr));
			}, 700);
		});
		return () => {
			cancelAnimationFrame(frameId);
			window.clearTimeout(clearId);
		};
	}, [children, reduced]);

	const activeText = reduced ? children : view.text;
	const activeOld = reduced ? "" : view.old;
	const activeKey = reduced ? 0 : view.key;

	useLayoutEffect(() => {
		const el = mid.current;
		const live = el?.querySelector<HTMLElement>("[data-live]");
		const out = el?.querySelector<HTMLElement>("[data-out]");
		if (!el || !live) return;
		const next = activeText ? measureNodeWidth(live) : 0;
		if (reduced || view.key === 0) {
			el.style.transition = "none";
			el.style.width = `${next}px`;
			fromWidth.current = null;
			return;
		}
		const previous = fromWidth.current;
		fromWidth.current = null;
		const start = previous ?? (out ? measureNodeWidth(out) : 0);
		el.style.transition = "none";
		el.style.width = `${start}px`;
		void el.offsetWidth;
		el.style.transition = "";
		el.style.width = `${next}px`;
	}, [view.key, reduced, activeText]);

	return (
		<span
			className={`ss-roll${className ? ` ${className}` : ""}`}
			data-align="start"
			data-variant="fade"
			style={style}
		>
			<span className="ss-roll__mid" ref={mid}>
				{activeOld && (
					<span className="ss-roll__item" data-out="" key={`o${activeKey}`}>
						{activeOld}
					</span>
				)}
				<span className="ss-roll__item" data-live="" key={`n${activeKey}`}>
					{activeKey > 0 ? (
						<span className="ss-roll__char">{activeText}</span>
					) : (
						activeText
					)}
				</span>
			</span>
		</span>
	);
}
