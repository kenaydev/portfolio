# Kydev — portfolio

Personal portfolio of Kenay Labrador, built with [Astro](https://astro.build). Fully static: no server, no database.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321/portfolio
npm run check     # type check
npm run build     # static site in ./dist
npm run preview   # serve ./dist locally
```

Requires Node.js 22 or newer.

## Edit the content

Every text and link lives in **`src/data/site.ts`**: name, email, LinkedIn/GitHub URLs, projects, stack and certifications. Components only render that data.

Pending before going live:

- [x] LinkedIn and GitHub URLs in `links`.
- [x] CV in `public/cv.pdf` (the hero "Download CV" button points to it).
- [x] Project source code URLs (`code`) and screenshots (`image`).
- [x] Live URLs (`demo`) for FreedayQuiz, Projettia and FilmGeek. `demoLabel` changes the button text.
- [ ] Demo URL for Wanderlust, if it gets deployed.
- [x] Certification PDFs (`pdf`) in `public/certs/`, exported as images so no ID number stays in the text layer.

Anything left empty is hidden, so the site never shows a dead link.

## Structure

```
src/
  data/site.ts            content (single source of truth)
  layouts/Base.astro      <head>, fonts, global styles
  styles/global.css       design tokens (logo colours) and shared buttons/cards
  components/
    Logo.astro            SVG logo (whole or one chevron)
    Nav.astro             quick links
    Hero.astro            headline + logo that opens on scroll to reveal CV/LinkedIn/GitHub
    Marquees.astro        two tilted bands scrolling in opposite directions
    Projects.astro        expandable project cards (one open at a time)
    Certifications.astro
    Contact.astro         contact info + form + footer
  pages/index.astro
public/                   favicon, robots.txt, CV, images
```

## Notes

- **Contact form:** the site is static, so the form opens the visitor's email app with the message pre-filled (nothing is stored or sent to third parties). To use a form service instead, set its endpoint in the form `action` (with `method="post"`) and remove the small script in `Contact.astro`.
- **Fonts** (Unbounded, Inter) are self-hosted through Fontsource (OFL licence), so no request goes to Google Fonts.
- **Animations** are CSS only (transform/opacity), no animation library.

## Deploy on GitHub Pages

The site is published at <https://kenaydev.github.io/portfolio/>. Every push to `main` builds and deploys it through `.github/workflows/deploy.yml`.

One-time setup: in **Settings → Pages**, set **Source** to **GitHub Actions**.

The address is set by `site` and `base` in `astro.config.mjs`. If the repository is renamed, update `base`. To use a custom domain, set `site` to it, remove `base` and add the domain in Settings → Pages.
