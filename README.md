[README.md](https://github.com/user-attachments/files/35837221/README.md)
# andrea braly · GTM engineering

Personal portfolio site for Andrea Braly, a GTM engineer and HubSpot super admin based in Dallas, TX.

The site covers recent GTM systems work, the tools I run day to day, my background and how to reach me.

**Live site:** `https://<your-github-username>.github.io/<repo-name>/` (or your custom domain, if you set one up)

## What's in this repo

| File | What it is |
|---|---|
| `index.html` | The entire site: markup, styles and script in one file |
| `README.md` | This file |

There's no build step, no framework and no dependencies. The only outside request is to Google Fonts, for Space Grotesk and Inter. If those fail to load, the page falls back to system fonts.

## Sections

- **Hero:** headline, one-line role summary and fig. 1, an animated diagram of the GTM pipeline (signals → enrich → score → route → pipeline)
- **Recent work:** six project cards, each with one headline metric
- **The stack I run:** the tools I administer and build with
- **Background:** one line per role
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

Everything lives in `index.html`. Search for these to find each section:

| To change | Search for |
|---|---|
| Headline and role line | `<h1>` and `class="sub"` |
| Project cards | `<article class="card">` (each card has a big number `<b>`, a label `.k`, a title `<h3>` and one sentence `<p>`) |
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
