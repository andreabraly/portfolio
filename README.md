# andrea braly · GTM engineering

Personal portfolio site for Andrea Braly, a GTM engineer and HubSpot super admin based in Dallas, TX.

The site covers recent GTM systems work, the tools I run day to day, my background and how to reach me.

## What's in this repo

| File | What it is |
|---|---|
| `index.html` | The homepage: markup, homepage styles and the schematic script |
| `site.css` | Shared design tokens (colours, type), nav, buttons and footer for every page |
| `theme.js` | The light/dark toggle. Remembers the choice; otherwise follows the system setting |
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

- **Hero:** oversized headline, role line, résumé button and fig. 1, an animated schematic of the GTM pipeline (signals → enrich → score → route → pipeline → revenue)
- **Recent work:** a bento grid of six projects, each with its own technical drawing; the CRM rebuild is featured
- **The lab:** five interactive demos, as an index list
- **Teardowns:** four build teardowns
- **The stack I run:** 17 tools in four categories. The squares are typographic marks, not the companies' logos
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
| Project tiles | `<article class="tile` (each has a figure `.ill`, a number `<b>`, a label `.k`, a title `<h3>`, one sentence `<p>` and a `.more` link) |
| Tile layout | `grid-template-areas` in the `.bento` rule (desktop, tablet and phone versions) |
| Lab demos | `class="lrow"` |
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

- Email: andreabraly@gmail.com
- LinkedIn: [linkedin.com/in/andreabraly](https://www.linkedin.com/in/andreabraly)
