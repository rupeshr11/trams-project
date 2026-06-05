import Highlight from "./Highlight.jsx";
import ArrowRight from "./ArrowRight.jsx";
import { offers } from "../data/content.js";
import { revealStyle } from "../utils/reveal.js";

// Reusable single row of the offers list.
function OfferRow({ tag, title, index }) {
	return (
		<a
			className="offer-row reveal"
			href="#contact"
			style={revealStyle(index * 90)}
		>
			<span className="offer-tag">{tag}</span>
			<span className="offer-title">{title}</span>
			<ArrowRight className="offer-arrow" />
		</a>
	);
}

export default function OfferSection() {
	return (
		<section className="offers" id="offers">
			<div className="container">
				<h2 className="offers-heading reveal">
					What we <Highlight variant="green">can</Highlight> offer you!
				</h2>

				<div className="offer-list">
					{offers.map((o, i) => (
						<OfferRow key={o.id} tag={o.tag} title={o.title} index={i} />
					))}
				</div>
			</div>
		</section>
	);
}
