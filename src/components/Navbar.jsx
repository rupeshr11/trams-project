import { useState } from "react";
import { navLinks } from "../data/content.js";

export default function Navbar() {
	const [open, setOpen] = useState(false);

	return (
		<header className="navbar">
			<div className="container nav-inner">
				<a href="#top" className="brand">
					Elementum
				</a>

				<nav className={`nav-links ${open ? "is-open" : ""}`}>
					{navLinks.map((link) => (
						<a key={link.label} href={link.href} onClick={() => setOpen(false)}>
							{link.label}
						</a>
					))}
				</nav>

				<button
					className="nav-toggle"
					aria-label="Toggle menu"
					aria-expanded={open}
					onClick={() => setOpen((v) => !v)}
				>
					<span />
					<span />
					<span />
				</button>
			</div>
		</header>
	);
}
