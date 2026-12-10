import type { HTMLAttributes, ReactNode } from "react";
import "./window.css";

interface WindowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
	title?: string;
	toolbar?: ReactNode;
	lead?: ReactNode;
	children?: ReactNode;
}

export function Window({
	title,
	toolbar,
	lead,
	className,
	children,
	...rest
}: WindowProps) {
	return (
		<div
			{...rest}
			className={`ss-window ss-recede${className ? ` ${className}` : ""}`}
		>
			<div className="ss-window__bar">
				<span className="ss-window__lights">
					<span className="ss-window__dot" />
					<span className="ss-window__dot" />
					<span className="ss-window__dot" />
				</span>
				{title !== undefined && (
					<span
						className="ss-window__title"
						data-toolbar={toolbar ? true : undefined}
					>
						{title}
					</span>
				)}
				{lead}
				{title === undefined && <span className="ss-window__spacer" />}
				{toolbar}
			</div>
			<div className="ss-window__body">{children}</div>
		</div>
	);
}

const INK = [
	"var(--ss-ink-1)",
	"var(--ss-ink-2)",
	"var(--ss-ink-3)",
	"var(--ss-ink-4)",
	"var(--ss-ink-5)",
];

interface BarProps extends HTMLAttributes<HTMLSpanElement> {
	w: number | string;
	h?: number;
	tone?: 1 | 2 | 3 | 4 | 5;
	r?: number;
	shrink?: boolean;
}

export function Bar({
	w,
	h = 6,
	tone = 3,
	r = 2,
	shrink,
	className,
	style,
	...rest
}: BarProps) {
	const gives = shrink ?? (typeof w === "number" && w > h * 3);
	return (
		<span
			{...rest}
			className={`ss-bar${className ? ` ${className}` : ""}`}
			data-shrink={gives || undefined}
			style={{
				width: w,
				height: h,
				borderRadius: r,
				background: INK[tone - 1],
				...style,
			}}
		/>
	);
}
