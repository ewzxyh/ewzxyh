import type { CSSProperties } from "react";
import { Avatar } from "./Avatar";
import "./Facepile.css";

export function Facepile({
	names,
	size = 22,
	overlap = 6,
	gap = 2,
	className,
	style,
	...rest
}: {
	names: string[];
	size?: number;
	overlap?: number;
	gap?: number;
	className?: string;
	style?: CSSProperties;
} & Record<`data-${string}`, unknown>) {
	const r = size / 2;
	const next = size - overlap + r;
	const mask = `radial-gradient(circle at ${next}px 50%, transparent ${r + gap}px, #000 ${r + gap + 0.5}px)`;
	return (
		<span
			{...rest}
			className={`ss-facepile${className ? ` ${className}` : ""}`}
			style={{ ["--ss-overlap" as string]: `${-overlap}px`, ...style }}
		>
			{names.map((n, i) => (
				<span
					className="ss-facepile__face"
					key={n}
					style={
						i < names.length - 1
							? { WebkitMaskImage: mask, maskImage: mask }
							: undefined
					}
				>
					<Avatar name={n} size={size} />
				</span>
			))}
		</span>
	);
}
