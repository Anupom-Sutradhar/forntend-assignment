# MISO Skincare Website

A responsive, frontend-only skincare shopping demonstration built with HTML, CSS, and vanilla JavaScript.

## Features

- Responsive navigation with accessible mobile menu behavior
- Curated brand, feature, routine, product, testimonial, tips, CTA, and footer sections
- Frontend shopping cart with quantity controls and removal
- Cart persistence using `localStorage`
- Newsletter email validation and accessible feedback
- Keyboard focus states and reduced-motion support
- Responsive layouts for mobile, tablet, laptop, and desktop screens

## Run locally

Open the project in VS Code and use Live Server, or run:

```powershell
python -m http.server 5500 --bind 0.0.0.0
```

Then visit `http://localhost:5500`.

## Structure

- `index.html` - page structure and content
- `style.css` - layout, components, responsive rules, and accessibility states
- `script.js` - navigation, cart, newsletter, and interface behavior
- `images/` - local product imagery
- `refference/` - supplied PDF and Figma design references
- `backup/` - original project copy; intentionally unchanged

## Demonstration limitations

The cart and newsletter are frontend demonstrations. Checkout does not process payments or place orders, and newsletter submissions are not sent to a backend. Social profiles and backend contact endpoints require real external accounts or services before use.
