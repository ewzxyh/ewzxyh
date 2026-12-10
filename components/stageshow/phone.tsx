import {
	type CSSProperties,
	type HTMLAttributes,
	type ReactNode,
	useId,
} from "react";
import "./phone.css";

const IPHONE = { w: 402, h: 874, r: 64 };
const CORNER = { a: 71, n: 2.31 };
const BAND = 3;
const GLASS = 10;
const EDGE = BAND + GLASS;
const BANDS: [number, string][] = [
	[13, "band"],
	[10, "var(--ss-phone-rim)"],
	[9.25, "var(--ss-phone-glass)"],
];
const BAND_STOPS = [0, 0.22, 0.48, 0.74, 1];
const SIGNAL_BARS = [6.33, 8.67, 11, 13.67];

function superellipsePath(w: number, h: number, a: number, n: number) {
	// 10 points per corner and tenths of a pixel: the path is written four times per phone,
	// and finer than this is invisible at the sizes the page draws it
	const steps = 10;
	const e = 2 / n;
	const pts: string[] = [];
	const corners: [number, number, number, number][] = [
		[w - a, a, 1, -1],
		[w - a, h - a, 1, 1],
		[a, h - a, -1, 1],
		[a, a, -1, -1],
	];
	corners.forEach(([cx, cy, sx, sy], c) => {
		for (let i = 0; i <= steps; i++) {
			const t = (i / steps) * (Math.PI / 2);
			const u = c % 2 === 0 ? Math.sin(t) : Math.cos(t);
			const v = c % 2 === 0 ? Math.cos(t) : Math.sin(t);
			pts.push(
				`${(cx + sx * a * u ** e).toFixed(1)} ${(cy + sy * a * v ** e).toFixed(1)}`,
			);
		}
	});
	return `M${pts.join("L")}Z`;
}

interface PhoneProps extends HTMLAttributes<HTMLDivElement> {
	width: number;
	time?: string;
	dark?: boolean;
	wallpaper?: string;
	children?: ReactNode;
}

export function Phone({
	width,
	time = "9:41",
	dark,
	wallpaper,
	className,
	style,
	children,
	...rest
}: PhoneProps) {
	const s = width / (IPHONE.w + EDGE * 2);
	const pt = (n: number) => n * s;
	const id = useId().replace(/:/g, "");
	const outline = superellipsePath(
		pt(IPHONE.w),
		pt(IPHONE.h),
		pt(CORNER.a),
		CORNER.n,
	);

	return (
		<div
			{...rest}
			className={`ss-phone${className ? ` ${className}` : ""}`}
			data-dark={dark || undefined}
			data-frame="pro"
			style={{
				width,
				height: pt(IPHONE.h + EDGE * 2),
				padding: pt(BAND),
				borderRadius: pt(IPHONE.r + EDGE),
				["--ps" as string]: `${s}px`,
				...style,
			}}
		>
			<svg
				aria-hidden="true"
				className="ss-phone__bands"
				height="100%"
				width="100%"
			>
				<defs>
					<linearGradient id={`${id}-band`} x1="0.2" x2="0.8" y1="0" y2="1">
						{BAND_STOPS.map((o, i) => (
							<stop
								key={o}
								offset={o}
								style={{ stopColor: `var(--ss-phone-band-${i + 1})` }}
							/>
						))}
					</linearGradient>
				</defs>
				<g
					strokeLinejoin="round"
					transform={`translate(${pt(EDGE)} ${pt(EDGE)})`}
				>
					{BANDS.map(([d, paint]) => (
						<path
							d={outline}
							fill="none"
							key={d}
							stroke={paint === "band" ? `url(#${id}-band)` : undefined}
							strokeWidth={pt(d * 2)}
							style={paint === "band" ? undefined : { stroke: paint }}
						/>
					))}
				</g>
			</svg>
			<div
				className="ss-phone__glass"
				style={{ padding: pt(GLASS), borderRadius: pt(IPHONE.r + GLASS) }}
			>
				<div
					className="ss-phone__window"
					style={{
						width: pt(IPHONE.w),
						height: pt(IPHONE.h),
						clipPath: `path('${outline}')`,
					}}
				>
					<div
						className="ss-phone__screen"
						style={{
							width: IPHONE.w,
							height: IPHONE.h,
							transform: `scale(${s})`,
							["--ss-screen-r" as string]: `${IPHONE.r}px`,
							...(wallpaper
								? ({ background: wallpaper } as CSSProperties)
								: {}),
						}}
					>
						<div className="ss-phone__status">
							<span className="ss-phone__time">{time}</span>
							<span className="ss-phone__glyphs">
								<Signal />
								<Wifi />
								<Battery />
							</span>
						</div>
						<span className="ss-phone__island" />
						<div className="ss-phone__content" data-status="true">
							{children}
						</div>
						<span className="ss-phone__home" />
					</div>
				</div>
			</div>
		</div>
	);
}

interface LockScreenProps extends HTMLAttributes<HTMLDivElement> {
	date?: string;
	time?: string;
	controls?: boolean;
	stack?: "bottom" | "top";
	size?: "full" | "satellite";
	children?: ReactNode;
}

export function LockScreen({
	date = "Tuesday, October 21",
	time = "9:41",
	stack = "bottom",
	size = "full",
	className,
	children,
	...rest
}: LockScreenProps) {
	return (
		<div
			{...rest}
			className={`ss-lock${className ? ` ${className}` : ""}`}
			data-size={size}
		>
			<div className="ss-lock__date">{date}</div>
			<div className="ss-lock__clock">{time}</div>
			<div className="ss-lock__stack" data-at={stack}>
				{children}
			</div>
		</div>
	);
}

interface NotificationProps
	extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
	icon?: ReactNode;
	title: ReactNode;
	body?: ReactNode;
	time?: string;
}

export function Notification({
	icon,
	title,
	body,
	time = "now",
	className,
	...rest
}: NotificationProps) {
	return (
		<div
			{...rest}
			className={`ss-notification${className ? ` ${className}` : ""}`}
		>
			<span className="ss-notification__icon">{icon}</span>
			<span className="ss-notification__text">
				<span className="ss-notification__head">
					<span className="ss-notification__title">{title}</span>
					<span className="ss-notification__time">{time}</span>
				</span>
				{body && <span className="ss-notification__body">{body}</span>}
			</span>
		</div>
	);
}

function Signal() {
	return (
		<svg
			aria-hidden="true"
			className="ss-phone__glyph ss-phone__signal"
			height="13.67"
			viewBox="0 0 20.33 13.67"
			width="20.33"
		>
			{SIGNAL_BARS.map((h, i) => (
				<rect
					fill="currentColor"
					height={h}
					key={h}
					rx={1.667}
					width={3.333}
					x={i * 5.667}
					y={13.67 - h}
				/>
			))}
		</svg>
	);
}

function Wifi() {
	return (
		<svg
			aria-hidden="true"
			className="ss-phone__glyph ss-phone__wifi"
			height="14.33"
			viewBox="0 0 19.33 14.33"
			width="19.33"
		>
			<path
				d="M0.415933 5.54283C0.902185 6.04412 1.66017 5.95818 2.27513 5.41393C4.30595 3.58064 6.83731 2.63535 9.66901 2.63535C12.5007 2.63535 15.0464 3.60928 17.0629 5.41393C17.6636 5.97251 18.4215 6.0298 18.9221 5.54283C19.4226 5.02722 19.4942 4.2538 18.9793 3.70954C16.8341 1.51819 13.3302 0 9.66901 0C6.00783 0 2.48965 1.53251 0.358727 3.72387C-0.156127 4.2538 -0.0989213 5.02722 0.415933 5.55715L0.415933 5.54283ZM3.94841 9.13779C4.50617 9.68205 5.22124 9.62476 5.85051 9.10915C6.88022 8.29276 8.25316 7.73418 9.66901 7.7485C11.0706 7.7485 12.4435 8.29276 13.4875 9.12347C14.1168 9.63908 14.8605 9.66773 15.4039 9.12347C15.9331 8.57921 16.0189 7.7485 15.4611 7.23289C14.0739 5.98683 11.9859 5.11315 9.68332 5.11315C7.38077 5.11315 5.27845 5.98683 3.9055 7.23289C3.41925 7.69121 3.31914 8.47896 3.96271 9.13779L3.94841 9.13779ZM8.72511 13.8929C9.34008 14.4801 9.98365 14.4801 10.5986 13.8929L11.757 12.7757C12.372 12.1742 12.5007 11.4151 11.7999 10.8995C11.2136 10.4841 10.4699 10.212 9.66901 10.212C8.86813 10.212 8.11015 10.4841 7.53809 10.9138C6.83731 11.4151 6.98033 12.1885 7.59529 12.7757L8.73942 13.8929L8.72511 13.8929Z"
				fill="currentColor"
				fillRule="evenodd"
			/>
		</svg>
	);
}

function Battery() {
	return (
		<svg
			aria-hidden="true"
			className="ss-phone__glyph ss-phone__battery"
			height="13.67"
			viewBox="0 0 29.33 13.67"
			width="29.33"
		>
			<path
				d="M0 6.4C0 4.15979 0 3.03969 0.435974 2.18404C0.819467 1.43139 1.43139 0.819467 2.18404 0.435974C3.03969 0 4.15979 0 6.4 0L19.933 0C22.1732 0 23.2933 0 24.149 0.435974C24.9016 0.819467 25.5135 1.43139 25.897 2.18404C26.333 3.03969 26.333 4.15979 26.333 6.4L26.333 7.26666C26.333 9.50687 26.333 10.627 25.897 11.4826C25.5135 12.2353 24.9016 12.8472 24.149 13.2307C23.2933 13.6667 22.1732 13.6667 19.933 13.6667L6.4 13.6667C4.15979 13.6667 3.03969 13.6667 2.18404 13.2307C1.43139 12.8472 0.819467 12.2353 0.435974 11.4826C0 10.627 0 9.50687 0 7.26666L0 6.4Z"
				fill="currentColor"
			/>
			<path
				d="M0 0L0 5C0.601505 4.8625 2 3.75 2 2.5C2 1.25 0.601505 0.1375 0 0Z"
				fill="currentColor"
				fillRule="evenodd"
				transform="translate(27.33 4.33)"
			/>
		</svg>
	);
}
