import type { Ref } from "react";
import "./cursor.css";

export function Cursor({ cursorRef }: { cursorRef: Ref<HTMLDivElement> }) {
	return (
		<div
			aria-hidden="true"
			className="ss-cursor"
			data-kind="pointer"
			data-style="real"
			ref={cursorRef}
		>
			<div className="ss-cursor__press">
				<div
					className="ss-cursor__glyph"
					data-active="true"
					data-glyph="pointer"
					style={{
						marginLeft: -7.5,
						marginTop: -5.25,
						transformOrigin: "7.5px 5.25px",
					}}
				>
					<svg aria-hidden="true" fill="none" height="24" viewBox="0 0 32 32" width="24">
						<g transform="translate(10 7)">
							<path
								d="m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z"
								fill="#fff"
							/>
							<path
								d="m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z"
								fill="#000"
							/>
						</g>
					</svg>
				</div>
			</div>
		</div>
	);
}
