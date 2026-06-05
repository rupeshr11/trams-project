// Central content/data for the Elementum landing page.
// Keeping copy + data here keeps components reusable and presentational.

export const navLinks = [
	{ label: "Services", href: "#services" },
	{ label: "Contact", href: "#contact" },
	{ label: "FAQs", href: "#faqs" },
];

// Scattered team avatars in the hero. `cls` maps to a position class in CSS.
export const heroAvatars = [
	{ id: 1, src: "https://i.pravatar.cc/160?img=15", cls: "pos-1", size: "sm" },
	{ id: 2, src: "https://i.pravatar.cc/160?img=33", cls: "pos-2", size: "md" },
	{ id: 3, src: "https://i.pravatar.cc/160?img=12", cls: "pos-3", size: "lg" },
	{ id: 4, src: "https://i.pravatar.cc/160?img=5", cls: "pos-4", size: "md" },
	{ id: 5, src: "https://i.pravatar.cc/160?img=8", cls: "pos-5", size: "lg" },
	{ id: 6, src: "https://i.pravatar.cc/160?img=52", cls: "pos-6", size: "md" },
	{ id: 7, src: "https://i.pravatar.cc/160?img=60", cls: "pos-7", size: "sm" },
	{ id: 8, src: "https://i.pravatar.cc/160?img=20", cls: "pos-8", size: "md" },
];

export const offers = [
	{
		id: "offer-1",
		tag: "Office of multiple interest content",
		title: "Colaborative & partnership",
	},
	{
		id: "offer-2",
		tag: "The hanger US Air force digital experimental",
		title: "We talk about our weight",
	},
	{
		id: "offer-3",
		tag: "Delta faucet content, social, digital",
		title: "Piloting digital confidence",
	},
];

export const testimonial = {
	quote:
		"Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.",
};

// Avatars floating around the testimonial card.
export const testimonialAvatars = [
	{
		id: 1,
		src: "https://i.pravatar.cc/160?img=11",
		cls: "t-pos-1",
		size: "sm",
	},
	{
		id: 2,
		src: "https://i.pravatar.cc/160?img=14",
		cls: "t-pos-2",
		size: "sm",
	},
	{
		id: 3,
		src: "https://i.pravatar.cc/160?img=47",
		cls: "t-pos-3",
		size: "sm",
	},
	{
		id: 4,
		src: "https://i.pravatar.cc/160?img=32",
		cls: "t-pos-4",
		size: "md",
	},
	{
		id: 5,
		src: "https://i.pravatar.cc/160?img=51",
		cls: "t-pos-5",
		size: "sm",
	},
	{
		id: 6,
		src: "https://i.pravatar.cc/160?img=68",
		cls: "t-pos-6",
		size: "lg",
	},
];

export const footerColumns = [
	{
		id: "company",
		title: "Company",
		links: ["Home", "Studio", "Service", "Blog"],
	},
	{
		id: "terms",
		title: "Terms & Policies",
		links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
	},
	{
		id: "follow",
		title: "Follow Us",
		links: ["Instagram", "LinkedIn", "Youtube", "Twitter"],
	},
];

export const footerContact = {
	title: "Get in touch",
	address: ["1498 W Fluton Sto, STE", "2D Chicago, IL 63967"],
	phone: "(128) 4567 89000",
	email: "info@elementum.com",
};
