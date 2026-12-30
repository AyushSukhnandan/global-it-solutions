# Global IT Solutions website

Static single-page site (hash-routed: Home, Services, About, Contact, Privacy, Terms).

## Preview
Open `index.html` in a browser — no server needed.

## Structure
- `index.html` – markup and all page views
- `css/style.css` – styles
- `js/main.js` – services/cards, illustrations, hash router, contact form
- `images/` – logo (all other visuals are drawn in code: SVG/CSS)

## Contact form
Until a Web3Forms key is set, the form opens the visitor's email app addressed to
info@globalitsolutions.tech. To send submissions directly, replace
`YOUR_WEB3FORMS_ACCESS_KEY_HERE` in the hidden `access_key` input in `index.html`
(leave `PLACEHOLDER_KEY` in `js/main.js` unchanged; it is only used for comparison).

## To check before going live
- Confirm the contact email and legal text (Privacy/Terms) are correct.
- Rewrite the services copy in `js/main.js` in your own words.
