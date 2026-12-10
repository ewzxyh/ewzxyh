import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./Row.css";

interface RowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
	lead?: ReactNode;
	title: ReactNode;
	subtitle?: ReactNode;
	meta?: ReactNode;
	unread?: boolean;
	pad?: number;
}

export function Row({
	lead,
	title,
	subtitle,
	meta,
	unread,
	pad = 12,
	className,
	style,
	children,
	...rest
}: RowProps) {
	return (
		<div
			{...rest}
			className={`ss-row${className ? ` ${className}` : ""}`}
			data-lead={lead ? "" : undefined}
			data-unread={unread || undefined}
			style={{ "--ss-row-pad": `${pad}px`, ...style } as CSSProperties}
		>
			{unread && <span aria-hidden="true" className="ss-row__dot" />}
			{lead && <span className="ss-row__lead">{lead}</span>}
			<span className="ss-row__body">
				<span className="ss-row__head">
					<span className="ss-row__title">{title}</span>
					{meta && <span className="ss-row__meta">{meta}</span>}
				</span>
				{subtitle && <span className="ss-row__subtitle">{subtitle}</span>}
			</span>
			{children}
		</div>
	);
}
