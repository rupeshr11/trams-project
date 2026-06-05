// Lightweight inline arrow icon (no external icon dependency).
export default function ArrowRight({ className = "" }) {
	return (
		<svg
			className={className}
			width="40"
			height="16"
			viewBox="0 0 40 16"
			fill="none"
			aria-hidden="true"
		>
			<path
				d="M0 8h36M30 2l7 6-7 6"
				stroke="currentColor"
				strokeWidth="1.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
