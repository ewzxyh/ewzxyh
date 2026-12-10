import {
	type HTMLAttributes,
	type ReactNode,
	useLayoutEffect,
	useRef,
} from "react";
import "./Collapse.css";

export function Collapse({
	open,
	reveal = "clip",
	from = "above",
	children,
	className,
	...rest
}: HTMLAttributes<HTMLDivElement> & {
	open: boolean;
	reveal?: "clip" | "drop";
	from?: "above" | "below";
	children: ReactNode;
}) {
	const rootRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);
	const prevOpenRef = useRef(open);

	useLayoutEffect(() => {
		const root = rootRef.current;
		const inner = innerRef.current;
		if (!root || !inner) return;
		if (inner.scrollHeight > 44) root.setAttribute("data-tall", "true");
		else root.removeAttribute("data-tall");
		if (prevOpenRef.current === open) return;
		prevOpenRef.current = open;
		root.setAttribute("data-moving", "true");
		const t = window.setTimeout(() => root.removeAttribute("data-moving"), 900);
		return () => window.clearTimeout(t);
	}, [open]);

	return (
		<div
			{...rest}
			className={`ss-collapse${className ? ` ${className}` : ""}`}
			data-from={reveal === "drop" ? from : undefined}
			data-open={open || undefined}
			data-reveal={reveal}
			onTransitionEnd={(e) => {
				if (
					e.target === e.currentTarget &&
					e.propertyName === "grid-template-rows"
				) {
					rootRef.current?.removeAttribute("data-moving");
				}
				rest.onTransitionEnd?.(e);
			}}
			ref={rootRef}
		>
			<div
				className="ss-collapse__inner"
				data-crop={reveal === "clip" || undefined}
				ref={innerRef}
			>
				{reveal === "drop" ? (
					<div className="ss-collapse__glide">{children}</div>
				) : (
					children
				)}
			</div>
		</div>
	);
}
