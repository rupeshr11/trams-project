// Reusable circular avatar. `size` -> sm | md | lg, `className` for positioning.
export default function Avatar({
	src,
	alt = "",
	size = "md",
	className = "",
	style,
}) {
	return (
		<span className={`avatar avatar-${size} ${className}`} style={style}>
			<img src={src} alt={alt} loading="lazy" />
		</span>
	);
}
