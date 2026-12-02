# Aaron Eversmeyer — Eversmeyer Mortgage Team website

A static, single-page site with no build step. To preview it:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

- `index.html`: page content and structure
- `styles.css`: design tokens (stone neutrals + pine accent, Fraunces + Inter) and layout
- `main.js`: mobile nav, payment calculator, quote form (opens the visitor's email app for now), scroll reveals
- `assets/img/`: optimized photos (JPG + WebP)

## Before launch
- Fairway compliance review of all copy, disclosures and the Equal Housing logo/text.
- Confirm legal link URLs in the footer (Terms, Privacy, Legal Disclosures currently point to Fairway's home pages).
- Confirm Lacie's last name and role, and the NMLS numbers for licensed team members.
- Connect the quote form to a real endpoint or CRM (see `main.js`).
