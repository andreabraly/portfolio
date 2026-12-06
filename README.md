# andrea braly · GTM engineering

Personal portfolio site for Andrea Braly, a GTM engineer and HubSpot super admin based in Dallas, TX.

The site covers recent GTM systems work, the tools I run day to day, my background and how to reach me.

## What's in this repo

| File | What it is |
|---|---|
| `index.html` | The homepage: markup, styles and script in one file |
| `work/*.html` | Case studies: CRM rebuild, intent signals, AI layer for sales |
| `lab/icp-demo.html` | Interactive ICP qualification demo (sample logic, no real data) |
| `page.css` | Shared styles for the case studies and the demo |
| `resume.pdf` | Résumé, linked from the nav and hero |
| `og.png` | 1200×630 link-preview image for LinkedIn, Slack and iMessage |
| `favicon.svg` | Browser tab icon |
| `README.md` | This file |

There's no build step, no framework and no dependencies. Upload the files keeping their folders (`work/`, `lab/`) and every link works. The only outside request is to Google Fonts, for Space Grotesk and Inter. If those fail to load, the page falls back to system fonts.

## Sections

- **Hero:** headline, one-line role summary, résumé button and fig. 1, an animated diagram of the GTM pipeline (signals → enrich → score → route → pipeline → revenue)
- **Recent work:** six project cards, each with one headline metric; four link to a case study
- **Demo:** a link to the ICP qualification demo
- **The stack I run:** the tools I administer and build with
- **Background:** one line per role, with dates, plus education
- **Contact:** email and LinkedIn

## Deploying with GitHub Pages

1. Create a new public repository, for example `andreabraly.github.io` or `gtm-portfolio`.
2. Upload `index.html` and `README.md` to the root of the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then pick `main` and `/ (root)`. Save.
5. After a minute or two, the site is live at the URL shown on that page.

If you name the repository `<your-github-username>.github.io`, the site serves from that root address instead of a subpath.

### Using a custom domain (optional)

To serve the site from `andreabraly.com`:

1. In **Settings → Pages → Custom domain**, enter `andreabraly.com` and save. GitHub adds a `CNAME` file to the repository.
2. At your domain registrar, add DNS records pointing to GitHub Pages:
   - `A` records for `@` pointing to GitHub's Pages IP addresses (listed in GitHub's "Managing a custom domain" docs)
   - a `CNAME` record for `www` pointing to `<your-github-username>.github.io`
3. Once DNS has propagated, turn on **Enforce HTTPS**.

## Editing the site

Most edits happen in `index.html`. Search for these to find each part of the site:

| To change | Search for |
|---|---|
| Headline and role line | `<h1>` and `class="sub"` |
| Project cards | `<article class="card">` (each card has a big number `<b>`, a label `.k`, a title `<h3>`, one sentence `<p>` and an optional `.more` link) |
| Link preview text | `og:` and `description` tags in `<head>` (each page has its own) |
| Case studies | `work/*.html` |
| Demo weights and thresholds | `const IND=` in `lab/icp-demo.html` |
| Résumé | replace `resume.pdf`, keeping the file name |
| Tools | `class="chip"` (an optional sub-label goes in `<i>`, for example `HubSpot <i>super admin</i>`) |
| Background rows | `class="row"` |
| Contact links | `id="contact"` |
| Diagram steps | `const st=[` in the script at the bottom |
| Colors | `:root` at the top of the `<style>` block (`--cob` is the main blue) |

The page supports light and dark mode automatically and adapts to phone screens. Below 760px wide, the diagram switches to a vertical layout.

## Notes

- Metrics on the project cards come from HubSpot and cover deals created since September 3, 2026. Dollar figures are left out on purpose.
- The current employer is described rather than named.

## Contact

- Email: andreabraly@gmail.com
- LinkedIn: [linkedin.com/in/andreabraly](https://www.linkedin.com/in/andreabraly)
