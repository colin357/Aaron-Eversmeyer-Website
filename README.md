# Aaron Eversmeyer — Eversmeyer Mortgage Team website

A static, single-page site with no build step. To preview it:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

- `index.html`: page content and structure
- `styles.css`: cream/plum palette taken from the team photos, Bricolage Grotesque + Instrument Sans, editorial rule-based layout
- `main.js`: mobile menu, sentence-style payment calculator, quote form (opens the visitor's email app for now)
- `assets/img/`: optimized photos (JPG + WebP)

## Before launch
- Fairway compliance review of all copy, disclosures and the Equal Housing logo/text.
- Confirm legal link URLs in the footer (Terms, Privacy, Legal Disclosures currently point to Fairway's home pages).
- Confirm Lacie's last name and role (add her to the "who does what" list in `index.html`), and NMLS numbers for licensed team members.
- Confirm the role descriptions in the team section with Aaron.
- The hero and "repeat list" use first name + last initial from public reviews on the old site; confirm Aaron is comfortable featuring them.
- Connect the quote form to a real endpoint or CRM (see `main.js`).
