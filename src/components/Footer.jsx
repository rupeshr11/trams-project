import { footerColumns, footerContact } from "../data/content.js";
import { revealStyle } from "../utils/reveal.js";

export default function Footer() {
	return (
		<footer className="footer">
			<div className="container">
				<div className="footer-grid">
					{footerColumns.map((col, i) => (
						<div
							className="footer-col reveal"
							key={col.id}
							style={revealStyle(i * 80)}
						>
							<h4>{col.title}</h4>
							<ul>
								{col.links.map((link) => (
									<li key={link}>
										<a href="#top">{link}</a>
									</li>
								))}
							</ul>
						</div>
					))}

					<div
						className="footer-col reveal"
						style={revealStyle(footerColumns.length * 80)}
					>
						<h4>{footerContact.title}</h4>
						<address>
							{footerContact.address.map((line) => (
								<span key={line}>{line}</span>
							))}
							<a href="tel:+12845678900">{footerContact.phone}</a>
							<a href={`mailto:${footerContact.email}`}>
								{footerContact.email}
							</a>
						</address>
					</div>
				</div>

				<p className="footer-copy">
					&copy; 2023 Elementum. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
