# Elementum — React Landing Page

A pixel-faithful, fully responsive React implementation of the **Elementum** agency
landing page from the provided Figma design.

Built with **React + Vite** and plain, well-structured CSS (no UI framework) to keep
full control over spacing, typography and layout accuracy.

## ✨ What's implemented

- **All sections from the design**
  - Sticky navbar (logo, links, animated mobile hamburger menu)
  - Hero with highlighted headline + scattered team avatars
  - "Tomorrow should be better than today" dual-image progress section
  - "What we can offer you!" interactive offers list
  - "What our customer says" testimonial with floating avatars
  - Mint "Subscribe to our newsletter" call-to-action
  - Four-column footer
- **Responsive** across mobile, tablet and desktop (CSS Grid + Flexbox + fluid `clamp()` type)
- **Reusable components**: `Highlight`, `Avatar`, `ArrowRight`, `SectionHeading`, `OfferRow`
- **Hover / focus interactions**: nav underlines, animated arrows, avatar lift, button lift
- **Subtle, meaningful animations** only (transforms/transitions) — disabled automatically
  under `prefers-reduced-motion`

## 🚀 Getting started

```bash
npm install
npm run dev      # start the dev server (Vite)
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

Then open the printed local URL (default http://localhost:5173).

## 📁 Project structure

```
elementum-react/
├─ index.html
├─ vite.config.js
├─ package.json
└─ src/
   ├─ main.jsx                # app entry
   ├─ App.jsx                 # section composition
   ├─ data/content.js         # all copy + data (keeps components presentational)
   ├─ styles/index.css        # design tokens + section styles + responsive rules
   └─ components/
      ├─ Navbar.jsx
      ├─ Hero.jsx
      ├─ ProgressSection.jsx
      ├─ OfferSection.jsx
      ├─ Testimonials.jsx
      ├─ Newsletter.jsx
      ├─ Footer.jsx
      ├─ Highlight.jsx         # reusable text highlight (green / yellow / pink)
      ├─ Avatar.jsx            # reusable circular avatar
      ├─ ArrowRight.jsx        # inline SVG arrow icon
      └─ SectionHeading.jsx
```

## 🎨 Design notes

- **Fonts:** `Quicksand` (display headings), `Poppins` (body), `Caveat` (newsletter script)
  loaded via Google Fonts in `index.html`.
- **Colors** are defined once as CSS custom properties (`:root`) in `styles/index.css`
  so the palette stays consistent and is easy to tweak.
- **Images:** team/customer avatars use `i.pravatar.cc` and the two meeting photos use
  Unsplash placeholders. Swap the URLs in `src/data/content.js` and
  `ProgressSection.jsx` with the real exported assets when available.
- The decorative accents (purple blob, coral triangles, rotated square, squiggles) are
  drawn with pure CSS — no extra image assets required.

## ✅ Evaluation checklist mapping

| Requirement                   | Where                                                             |
| ----------------------------- | ----------------------------------------------------------------- |
| Accuracy to Figma             | layout, palette tokens, highlighted headings, framed sections     |
| Clean, structured code        | one component per section + shared primitives                     |
| Component reusability         | `Highlight`, `Avatar`, `OfferRow`, `ArrowRight`, `SectionHeading` |
| Responsiveness                | `@media` for tablet (1024px) and mobile (640px)                   |
| Spacing / typography / layout | CSS tokens, `clamp()` type scale, Grid areas                      |
| Hover states                  | nav, offers, avatars, buttons                                     |
| Animations (bonus, subtle)    | transitions only + reduced-motion guard                           |
