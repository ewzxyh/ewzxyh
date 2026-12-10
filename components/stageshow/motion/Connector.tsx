import { type ReactNode, useLayoutEffect, useRef } from "react";
import type { Point } from "../measure";
import "./Connector.css";

interface ConnectorProps {
	from: Point;
	to: Point;
	route?: "straight";
	show: boolean;
	label?: ReactNode;
	className?: string;
}

export function Connector({
	from,
	to,
	show,
	label,
	className,
}: ConnectorProps) {
	const d = `M${from.x} ${from.y}L${to.x} ${to.y}`;
	const svgRef = useRef<SVGSVGElement>(null);
	const lineRef = useRef<SVGPathElement>(null);
	const labelRef = useRef<HTMLSpanElement>(null);

	useLayoutEffect(() => {
		const el = lineRef.current;
		const svg = svgRef.current;
		const lbl = labelRef.current;
		const setArrived = (val: boolean) => {
			svg?.toggleAttribute("data-arrived", val);
			lbl?.toggleAttribute("data-arrived", val);
		};
		setArrived(false);
		if (!show || !el || !d) return;
		const check = () => {
			const offset = parseFloat(getComputedStyle(el).strokeDashoffset);
			if (Math.abs(offset) < 0.0001) setArrived(true);
		};
		const settle = (event: TransitionEvent) => {
			if (event.target === el && event.propertyName === "stroke-dashoffset") {
				check();
			}
		};
		el.addEventListener("transitionend", settle);
		el.addEventListener("transitioncancel", settle);
		check();
		return () => {
			el.removeEventListener("transitionend", settle);
			el.removeEventListener("transitioncancel", settle);
		};
	}, [d, show]);

	const midX = (from.x + to.x) / 2;
	const midY = (from.y + to.y) / 2;

	return (
		<>
			<svg
				aria-hidden="true"
				className={`ss-connector${className ? ` ${className}` : ""}`}
				data-show={show || undefined}
				ref={svgRef}
			>
				<path
					className="ss-connector__line"
					d={d}
					pathLength={1}
					ref={lineRef}
				/>
				<circle className="ss-connector__dot" cx={to.x} cy={to.y} r={3} />
			</svg>
			{label !== undefined && (
				<span
					className="ss-connector__label"
					data-show={show || undefined}
					ref={labelRef}
					style={{ left: midX, top: midY }}
				>
					{label}
				</span>
			)}
		</>
	);
}
