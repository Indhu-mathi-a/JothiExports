# JOTHI EXPORTS — Corporate Website

Static multi-page corporate website built with semantic HTML5, CSS3, and vanilla JavaScript.

## Pages Included
- `index.html` — Home
- `about.html` — About Us & Founder Profile (M. Anandan)
- `infrastructure.html` — Production Infrastructure & Facility Sections
- `capabilities.html` — Complete 6-Stage Production Capabilities & Production Management
- `quality-safety.html` — Quality Checking & Workers' Safety & Welfare
- `global-presence.html` — Connecting Production with Global Markets
- `contact.html` — Contact Details, Enquiry Form, WhatsApp & Google Maps

## Facility Photographs & Portrait
- Logo: `logo.png` (existing Agal Vilakku emblem)
- Images in `assets/images/`:
  - `founder-portrait.jpg` (M. Anandan, Founder)
  - `hero-production.jpg`
  - `sewing-machinery.jpg`
  - `power-table.jpg`
  - `fabric-cutting.jpg`
  - `quality-checking.jpg`
  - `ironing-finishing.jpg`
  - `packing-dispatch.jpg`

## Configuring Contact Form Email Delivery
The enquiry form in `contact.html` (`js/contact.js`) reads its endpoint from `js/config.js`:
- Default: `https://formsubmit.co/ajax/jothiexports2026@gmail.com`
- When deployed on a web server (HTTP/HTTPS), the first test submission triggers a one-time activation email from FormSubmit to `jothiexports2026@gmail.com`.
- Alternatively, update `window.JOTHI_CONFIG.contactEndpoint` in `js/config.js` to a Web3Forms, Formspree, or custom backend URL.

