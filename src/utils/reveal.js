// Small helper to stagger scroll-reveal animations via a CSS custom property.
// Returns an inline style object (or undefined for no delay) so components stay
// declarative without inline keyframes.
export function revealStyle(delayMs) {
	if (!delayMs) return undefined;
	const style = { "--reveal-delay": `${delayMs}ms` };
	return style;
}
