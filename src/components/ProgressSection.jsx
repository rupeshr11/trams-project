import Highlight from "./Highlight.jsx";
import { revealStyle } from "../utils/reveal.js";

export default function ProgressSection() {
	return (
		<section className="progress" id="services">
			<div className="container">
				<div className="progress-frame">
					<div className="progress-grid">
						<div className="progress-text top-left reveal">
							<h2 className="progress-heading">
								<Highlight variant="yellow">Tomorrow</Highlight> should be
								better than <Highlight variant="green">today</Highlight>
							</h2>
							<p>
								We are a team of strategists, designers, communicators, and
								researchers. Together, we believe that progress only happens
								when you refuse to play things safe.
							</p>
							<a className="link-arrow" href="#offers">
								Read more <span className="line" />
							</a>
						</div>

						<figure
							className="progress-img img-top reveal"
							style={revealStyle(120)}
						>
							<img
								src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=80"
								alt="Two colleagues in a meeting"
								loading="lazy"
							/>
							<span className="tri tri-coral" aria-hidden="true" />
						</figure>

						<figure
							className="progress-img img-bottom reveal"
							style={revealStyle(80)}
						>
							<img
								src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=80"
								alt="Team working together at a desk"
								loading="lazy"
							/>
							<span className="tri tri-coral-lg" aria-hidden="true" />
						</figure>

						<div
							className="progress-text bottom-right reveal"
							style={revealStyle(160)}
						>
							<h3 className="progress-subheading">
								<Highlight variant="yellow">See</Highlight> how we can help you{" "}
								<Highlight variant="yellow">progress</Highlight>
							</h3>
							<p>
								We add a layer of fearless insights and action that allows
								change makers to accelerate their progress in areas such as
								brand, design, digital communications, and social research.
							</p>
							<a className="link-arrow" href="#offers">
								Read more <span className="line" />
							</a>
						</div>
					</div>
					<span className="squiggle squiggle-pink" aria-hidden="true" />
				</div>
			</div>
		</section>
	);
}
