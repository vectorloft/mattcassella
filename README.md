# mattcassella.com

## Deploy

On GitHub, open **Actions > Deploy the website > Run workflow** and pick one:

- **Practice run** lists what would be uploaded and changes nothing.
- **Deploy to the live site** uploads the files that differ from the ones on the server, then clears Cloudflare's cache. It never deletes anything, so remove old files by hand.

To send one folder only, type it in the **One folder only** box, such as `select`.

It needs three [repository secrets](https://github.com/vectorloft/mattcassella/settings/secrets/actions): `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. Add `CLOUDFLARE_ZONE_ID` and `CLOUDFLARE_API_TOKEN` (a token with Zone > Cache Purge permission) to clear the cache automatically. If the site sits in more than one folder on the server, add a repository variable `FTP_FOLDER` with the right one. If the host isn't Bluehost, set the variable `FTP_CERTIFICATE_NAME` to the name on its FTP certificate. The upload script is `.github/deploy/deploy.py` (same as Mindless Game Studio's).

## Launch notes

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
