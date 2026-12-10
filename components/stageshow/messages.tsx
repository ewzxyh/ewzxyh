import {
	type CSSProperties,
	type ReactNode,
	useLayoutEffect,
	useRef,
} from "react";
import "./messages.css";

function threadTops(root: HTMLElement) {
	const style = getComputedStyle(root);
	const extra =
		style.boxSizing === "border-box"
			? 0
			: [
					style.paddingLeft,
					style.paddingRight,
					style.borderLeftWidth,
					style.borderRightWidth,
				].reduce((sum, value) => sum + (parseFloat(value) || 0), 0);
	const width = parseFloat(style.width) + extra;
	const scale = (width && root.getBoundingClientRect().width / width) || 1;
	const parents = new Map<Element, number>();
	return new Map(
		Array.from(root.children, (el) => {
			const parent = (el as HTMLElement).offsetParent;
			if (parent && !parents.has(parent)) {
				parents.set(parent, parent.getBoundingClientRect().top);
			}
			const parentTop = parent ? (parents.get(parent) ?? 0) : 0;
			return [el, (el.getBoundingClientRect().top - parentTop) / scale];
		}),
	);
}

interface ThreadProps {
	app?: "imessage" | "sms" | "chat";
	className?: string;
	style?: CSSProperties;
	children?: ReactNode;
}

export function Thread({
	app = "imessage",
	className,
	style,
	children,
}: ThreadProps) {
	const ref = useRef<HTMLDivElement>(null);
	const prevTops = useRef<Map<Element, number>>(new Map());

	useLayoutEffect(() => {
		const root = ref.current;
		if (!root) return;
		const next = threadTops(root);
		const prev = prevTops.current;
		for (const [node, top] of Array.from(next)) {
			const el = node as HTMLElement;
			const was = prev.get(el);
			if (was === undefined || Math.abs(was - top) < 0.001) continue;
			const now = parseFloat(getComputedStyle(el).top) || 0;
			el.style.transition = "none";
			el.style.top = `${was + now - top}px`;
			void el.offsetWidth;
			el.style.transition = "";
			el.style.top = "";
		}
		prevTops.current = next;
	});

	return (
		<div
			className={`ss-thread${className ? ` ${className}` : ""}`}
			data-app={app}
			ref={ref}
			style={style}
		>
			{children}
		</div>
	);
}

interface BubbleProps {
	from: "me" | "them";
	typing?: boolean;
	tail?: boolean;
	className?: string;
	style?: CSSProperties;
	children?: ReactNode;
}

export function Bubble({
	from,
	typing = false,
	tail,
	className,
	style,
	children,
}: BubbleProps) {
	return (
		<div
			className={`ss-bubble-row${className ? ` ${className}` : ""}`}
			data-from={from}
			style={style}
		>
			<div
				className="ss-bubble"
				data-tail={tail || undefined}
				data-typing={typing || undefined}
			>
				{typing ? (
					<span aria-hidden="true" className="ss-bubble__dots">
						<i />
						<i />
						<i />
					</span>
				) : (
					<span className="ss-bubble__text">{children}</span>
				)}
			</div>
		</div>
	);
}
