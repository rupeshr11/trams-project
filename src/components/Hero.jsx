import Highlight from "./Highlight.jsx";
import Avatar from "./Avatar.jsx";
import { heroAvatars } from "../data/content.js";
import { revealStyle } from "../utils/reveal.js";

export default function Hero() {
	return (
		<section className="hero" id="top">
			<div className="container">
				<div className="hero-frame reveal">
					<h1 className="hero-title">
						The <Highlight variant="yellow">thinkers</Highlight> and doers were{" "}
						<Highlight variant="pink">changing</Highlight> the{" "}
						<Highlight variant="green">status</Highlight> Quo with
					</h1>
					<span className="blob blob-purple" aria-hidden="true" />
				</div>

				<p className="hero-sub reveal" style={revealStyle(120)}>
					We are a team of strategists, designers, communicators, and
					researchers. Together, we believe that progress only happens when you
					refuse to play things safe.
				</p>

				<div className="hero-avatars">
					{heroAvatars.map((a) => (
						<Avatar
							key={a.id}
							src={a.src}
							size={a.size}
							className={a.cls}
							alt="Team member"
						/>
					))}
					<span className="squiggle squiggle-left" aria-hidden="true" />
				</div>
			</div>
		</section>
	);
}
