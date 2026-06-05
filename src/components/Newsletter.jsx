import { revealStyle } from "../utils/reveal.js";

export default function Newsletter() {
	return (
		<section className="newsletter" id="faqs">
			<div className="container newsletter-inner">
				<span className="squiggle squiggle-top" aria-hidden="true" />
				<h2 className="newsletter-heading reveal">
					Subscribe to
					<br />
					our newsletter
				</h2>
				<p className="newsletter-sub reveal" style={revealStyle(100)}>
					To make your stay special and even more memorable.
				</p>
				<button className="btn-dark reveal" style={revealStyle(180)}>
					Subscribe Now
				</button>
				<span className="deco-square" aria-hidden="true" />
			</div>
		</section>
	);
}
