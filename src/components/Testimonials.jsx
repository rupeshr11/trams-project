import Highlight from "./Highlight.jsx";
import Avatar from "./Avatar.jsx";
import { testimonial, testimonialAvatars } from "../data/content.js";
import { revealStyle } from "../utils/reveal.js";

export default function Testimonials() {
	return (
		<section className="testimonials" id="contact">
			<div className="container">
				<h2 className="testimonials-heading reveal">
					<Highlight variant="green">What</Highlight> our customer{" "}
					<Highlight variant="yellow">says</Highlight>
				</h2>

				<div className="testimonial-stage">
					{testimonialAvatars.map((a, i) => (
						<Avatar
							key={a.id}
							src={a.src}
							size={a.size}
							className={`${a.cls} reveal`}
							style={revealStyle(i * 70)}
							alt="Happy customer"
						/>
					))}

					<blockquote className="testimonial-card reveal">
						<span className="quote-mark quote-open">&ldquo;</span>
						<p>{testimonial.quote}</p>
						<span className="quote-mark quote-close">&rdquo;</span>
					</blockquote>
				</div>

				<div className="testimonial-nav">
					<button aria-label="Previous testimonial" className="t-nav-btn">
						&#8592;
					</button>
					<button aria-label="Next testimonial" className="t-nav-btn">
						&#8594;
					</button>
				</div>
			</div>
		</section>
	);
}
