# andrea braly · GTM engineering

Personal portfolio site for Andrea Braly, a GTM engineer and HubSpot super admin based in Dallas, TX.

The site covers recent GTM systems work, the tools I run day to day, my background and how to reach me.

## What's in this repo

| File | What it is |
|---|---|
| `index.html` | The homepage: markup, homepage styles and the schematic script |
| `site.css` | Shared design tokens (colours, type), nav, buttons and footer for every page |
| `theme.js` | The light/dark toggle. Remembers the choice; otherwise follows the system setting |
| `fig.js` | Draws each case study's architecture diagram from the steps listed on that page |
| `assets/logos/` | *Optional.* Official tool logos (SVG). Any file added here replaces that tool's two-letter mark in one ink colour; see the README inside |
| `work/*.html` | Case studies: CRM rebuild, intent signals, AI layer for sales, territory prospecting engine, pre-qualified deal stage |
| `lab/*.html` | Interactive demos on made-up data: ICP qualification, lead routing, lifecycle map, clean-deal checker, territory drop builder |
| `teardown/*.html` | Sanitized teardowns: intent signals bot, Clay territory engine, Claude skills for sales, HubSpot routing workflows |
| `page.css` | Styles for the case studies, demos and teardowns |
| `headshot.jpg` | *Optional.* Add a 4:5 photo with this name and it replaces the "ab." monogram in the background section |
| `resume.pdf` | Résumé, linked from the nav and hero |
| `og.png` | 1200×630 link-preview image for LinkedIn, Slack and iMessage |
| `favicon.svg` | Browser tab icon |
| `README.md` | This file |

There's no build step, no framework and no dependencies. Upload the files keeping their folders (`work/`, `lab/`, `teardown/`) and every link works. The only outside request is to Google Fonts, for Space Grotesk, Inter and IBM Plex Mono. If those fail to load, the page falls back to system fonts.

## Design

Warm off-white canvas (`#F8F7F4`), near-black type (`#18191C`) and cobalt (`#1240E0`), with pale blue (`#E6ECFD`) and near-black project surfaces. Space Grotesk for display, Inter for text, IBM Plex Mono for figure captions and labels. Light and dark mode both work, with a toggle in the nav; motion stops for anyone with reduced motion turned on.

Every figure is labelled. Bars marked "to scale" use the real numbers; anything marked "schematic" or "illustrative" shows how a system works and is not measured data.

## Sections

- **Hero:** an inset cobalt panel with the oversized headline, role line, résumé button and fig. 1, an animated schematic of the GTM pipeline (signals → enrich → score → route → pipeline → revenue)
- **Recent work:** four numbered projects (P/01–P/04) in an asymmetric grid, each with an architecture drawing. P/01 is the flagship: the CRM rebuild, the lifecycle and the pre-qualified stage in one card
- **The lab:** a dark preview of the ICP qualification demo, then the other four demos
- **Teardowns:** four build teardowns
- **The stack I run:** 17 tools in four categories. Two-letter marks by default; add official logos to `assets/logos/` to replace them
- **Background:** optional headshot, a short introduction and a career timeline, plus education
- **Contact:** email, LinkedIn and résumé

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
| Headline and role line | `<h1>` and `class="hero-meta"` (cobalt words are wrapped in `<em>`) |
| Project tiles | `<article class="tile` (`.p1`–`.p4`; each has a project number `.pno`, a figure `.ill`, a number `<b>`, a label `.k`, a title `<h3>`, one sentence `<p>` and a `.more` link) |
| Flagship parts | `class="parts"` inside `.p1` |
| Lab preview | `class="console"` (it shows the demo's default sample account; update it if the demo's defaults change) |
| Case-study diagram | the `<ol class="flow" id="steps">` list on each case study; `fig.js` draws from it |
| Case-study comparisons | `class="cmp"`; set each bar's length with `--v` (to scale, real numbers only) |
| Tile layout | `grid-template-areas` in the `.bento` rule (desktop, tablet and phone versions) |
| Other lab demos | `class="lrow"` |
| Teardowns | `class="td"` |
| Link preview text | `og:` and `description` tags in `<head>` (each page has its own) |
| Case studies | `work/*.html` |
| Demo weights and thresholds | `const IND=` in `lab/icp-demo.html` |
| Résumé | replace `resume.pdf`, keeping the file name |
| Tools | `class="logo"` (the two-letter mark goes in `.glyph`, an optional sub-label in `<i>`) |
| Timeline rows | `class="tl"` |
| Contact links | `id="contact"` |
| Diagram steps | `const st=[` in the script at the bottom |
| Colours and fonts | `:root` at the top of `site.css` (`--cob` is the main blue; dark-mode values sit just below) |

Below 760px wide, the schematic switches to a vertical layout and the bento grid stacks into one column.

## Notes

- Metrics on the project tiles come from HubSpot and cover deals created since September 3, 2026. Dollar figures are left out on purpose.
- The current employer is described rather than named.

## Contact

- Email: andrea@andreabraly.com
- LinkedIn: [linkedin.com/in/andreabraly](https://www.linkedin.com/in/andreabraly)
