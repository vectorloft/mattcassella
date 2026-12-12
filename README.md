# mattcassella.com: launch package

Two folders:

- `site/`  The public portfolio (16 pages). Upload the contents to the web root.
- `select/`  The MNTN Select case study (public).

## Public site
- Plain HTML, CSS, and images. Fonts load from Google Fonts (Geologica, Instrument Sans, Lato).
- `index.html` is the home page. Others: about, work, craft, ai, leadership, career, everest, contact, interactives, mntn-product, beyond, and four `case-*.html` case studies.
- The home page has entrance and scroll animations (a small inline script). They switch off for visitors who prefer reduced motion.
- `_redirects` (Netlify / Cloudflare Pages) and `redirects.htaccess.txt` (Apache) map the old WordPress URLs to the new pages with 301s.
- `robots.txt` and `sitemap.xml` are included. Edit the domain in `sitemap.xml` if it is not https://www.mattcassella.com/.

## MNTN Select case study
The Select case study lives in `select/` and is now public. If you previously added password protection to `/select/` on the server (an `.htaccess`/`.htpasswd`, Netlify password protection, or Cloudflare Access), remove it. `select/flightplan.html` redirects to `case-flightplan.html`.

## Before you publish
- Confirm MNTN is comfortable with the Select and FlightPlan names, figures, partner names, roadmap items, and screenshots on the private pages.
- Confirm the PETSMART demo screens and the workflow diagram (internal names) are cleared for public use.
- Confirm your CEO is comfortable with the paraphrased endorsement on the home page.
- Confirm the stock image used for 200%+ Subscriptions is licensed.
- Decide whether your phone number should stay on the Contact page.
- Add analytics if you want it (not included).
