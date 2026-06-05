// Reusable inline text highlighter used across headings.
// variant: "green" (background swatch) | "yellow" (underline stroke) | "pink" (soft blob)
export default function Highlight({ children, variant = "green" }) {
	return <span className={`hl hl-${variant}`}>{children}</span>;
}
