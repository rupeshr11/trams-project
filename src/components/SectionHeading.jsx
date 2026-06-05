// Reusable section heading wrapper for consistent typography.
export default function SectionHeading({ children, className = "", id }) {
	return (
		<h2 id={id} className={`section-heading ${className}`}>
			{children}
		</h2>
	);
}
