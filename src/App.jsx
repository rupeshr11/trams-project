import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProgressSection from "./components/ProgressSection.jsx";
import OfferSection from "./components/OfferSection.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";

// Reveal elements (class "reveal") as they scroll into view.
function useScrollReveal() {
	useEffect(() => {
		const els = Array.from(document.querySelectorAll(".reveal"));
		if (els.length === 0) return;

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (reduceMotion || !("IntersectionObserver" in window)) {
			els.forEach((el) => el.classList.add("is-visible"));
			return;
		}

		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						io.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 },
		);

		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
}

export default function App() {
	useScrollReveal();

	return (
		<div className="page">
			<Navbar />
			<main>
				<Hero />
				<ProgressSection />
				<OfferSection />
				<Testimonials />
				<Newsletter />
			</main>
			<Footer />
		</div>
	);
}
