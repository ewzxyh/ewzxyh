import type { HTMLAttributes } from "react";
import "./Avatar.css";

interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
	name?: string;
	size?: number;
}

const PEOPLE = [
	"#c98f6e",
	"#6f9b7d",
	"#7b86c7",
	"#c47a9e",
	"#8c9ab0",
	"#c2a35a",
];

function hue(name: string) {
	let h = 0;
	for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 9973;
	return PEOPLE[h % PEOPLE.length];
}

export function Avatar({
	name = "",
	size = 24,
	className,
	style,
	...rest
}: AvatarProps) {
	const initial = name.trim()[0]?.toUpperCase() ?? "";
	return (
		<span
			{...rest}
			className={`ss-avatar${className ? ` ${className}` : ""}`}
			data-tone="person"
			style={{
				width: size,
				height: size,
				fontSize: Math.round(size * (size < 24 ? 0.5 : 0.42)),
				background: hue(name),
				color: "#fff",
				...style,
			}}
		>
			<span className="ss-avatar__initial">{initial}</span>
		</span>
	);
}
