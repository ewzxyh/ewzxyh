import {
	type HTMLAttributes,
	type ReactNode,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { Roll } from "../motion/Roll";
import "./Button.css";

type ButtonProps = HTMLAttributes<HTMLSpanElement> & {
	variant?: "primary" | "secondary" | "tertiary" | "ghost" | "danger";
	size?: "small" | "medium" | "large";
	icon?: ReactNode;
};

export function Button({
	variant = "secondary",
	size = "medium",
	icon,
	children,
	className,
	...rest
}: ButtonProps) {
	const [shownIcon, setShownIcon] = useState<ReactNode>(icon);
	const leadRef = useRef<HTMLSpanElement>(null);
	const buttonRef = useRef<HTMLSpanElement>(null);
	const has = icon != null;

	useLayoutEffect(() => {
		const btn = buttonRef.current;
		const lead = leadRef.current;
		if (!has) {
			btn?.removeAttribute("data-leading");
			lead?.removeAttribute("data-open");
			return;
		}
		const id = requestAnimationFrame(() => {
			setShownIcon(icon);
			btn?.setAttribute("data-leading", "");
			lead?.setAttribute("data-open", "true");
		});
		return () => cancelAnimationFrame(id);
	}, [has, icon]);

	const activeIcon = icon ?? shownIcon;

	return (
		<span
			data-cursor="pointer"
			{...rest}
			className={`ss-button${className ? ` ${className}` : ""}`}
			data-leading={has ? "" : undefined}
			data-size={size}
			data-variant={variant}
			ref={buttonRef}
		>
			{activeIcon != null && (
				<span
					className="ss-button__icon ss-button__lead"
					data-open={has ? "true" : undefined}
					onTransitionEnd={(e) => {
						if (!has && e.propertyName === "width") setShownIcon(null);
					}}
					ref={leadRef}
				>
					{activeIcon}
				</span>
			)}
			{children != null && children !== false && (
				<span className="ss-button__label">
					{typeof children === "string" || typeof children === "number" ? (
						<Roll>{String(children)}</Roll>
					) : (
						children
					)}
				</span>
			)}
		</span>
	);
}
