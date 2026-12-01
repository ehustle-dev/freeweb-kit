# FreeWeb Kit

Small reusable starter for FreeWeb client sites. Vite multi-page, plain HTML + CSS + a little vanilla JS, Handlebars partials for shared parts.

Demo base is `/freeweb-kit/` for GitHub Pages. Client sites should use `base: "./"`.

- Repo: https://github.com/ehustle-dev/freeweb-kit
- Pages: https://ehustle-dev.github.io/freeweb-kit/

## Start a site from this kit

1. Copy this folder to `D:\Projects\<slug>` (short kebab-case name).
2. Create a fresh git remote at `ehustle-dev/<slug>`.
3. In `vite.config.js`, set `base: "./"` and list every HTML page in `build.rollupOptions.input`.
4. Fill `BRIEF-TEMPLATE.md` (or your brief) and pick:
   - `data-theme="..."` on `<html>`
   - a font class on `<html>` (`modern-sans`, `slab-trade`, ...)
   - hero + section + nav + footer partials that fit the niche
5. Replace placeholder copy and `public/images/` with client assets. Check orientation before shipping.
6. Compose pages with Handlebars includes, e.g. `{{> heroes/hero-photo }}`.
7. On home pages with a dark photo hero, add `class="home"` to `<body>` so the nav starts light-on-dark, then switches to dark text when sticky.
8. `npm install` then `npm run build`. Deploy via `.github/workflows/deploy.yml`.

Service / tradie sites: use `hero-photo` (quote form on the right) and `nav-bar`.
Brand / food / venue / creator sites: use `hero-brand` or `hero-video`, `nav-centered`, gallery/socials - not a trade template.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run fonts` copies the needed OFL woff2 files from `@fontsource/*` into `public/fonts`.

## Part names

### Heroes
- `heroes/hero-photo` - full-bleed photo, H1 over gradient scrim, compact quote form right (stacks below on mobile)
- `heroes/hero-split` - photo half + text half, no dead space
- `heroes/hero-brand` - lookbook/brand hero with enquire/follow CTAs, no form
- `heroes/hero-video` - YouTube facade as background feature; plays inline

### Sections
- `sections/services-grid` - photo cards, no stock icons
- `sections/process-journey` - numbered steps on a path (horizontal desktop, vertical under 700px)
- `sections/gallery`
- `sections/reviews`
- `sections/faq` - `details` / `summary`
- `sections/service-areas`
- `sections/about-split` - add `about-split__grid--flip` to alternate image side
- `sections/cta-band` - heading and button kept together
- `sections/video-embed` - `i.ytimg.com` facade to `youtube-nocookie.com/embed/ID?autoplay=1&rel=0&playsinline=1`
- `sections/socials-follow`

### Navs
- `navs/nav-bar` - logo left, links, phone + CTA, three-line hamburger to X
- `navs/nav-centered` - brand style

### Footers
- `footers/footer-columns`
- `footers/footer-simple`

### Forms (front end only)
- `forms/quote-form-compact`
- `forms/contact-form`

Do not wire FormSubmit, Netlify Forms, mailto fallbacks, or thanks pages here. Max connects sending later.

## Font pairings

Add the matching CSS file from `public/fonts/` and set a class on `<html>`:

| Class | Display | Body |
| --- | --- | --- |
| `serif-classic` | Libre Baskerville | Source Serif 4 |
| `modern-sans` | Outfit | DM Sans |
| `slab-trade` | Roboto Slab | Source Sans 3 |
| `brush-script` | Pacifico | Lora |
| `bubbly-fun` | Lilita One | Nunito |
| `elegant-editorial` | Cormorant Garamond | Mulish |

Match heading type to the client logo lettering when they supply one.

## Colour themes

Set `data-theme` on `<html>`:

- `trade-dark`
- `warm-rustic`
- `soft-feminine`
- `neon-loud`
- `coastal`
- `forest`
- `ink-paper`
- `sunset`

Prefer colours from the brief or logo. Do not invent a brand colour and later claim it was specified.

## Baked-in rules

These come from `freeweb-builds.mdc` (De-slop pass and Lessons). The base CSS and partials are shaped around them:

1. No em dashes in copy. Use plain hyphens.
2. Hero about 70-80vh (`min-height: clamp(34rem, 78vh, 46rem)`). Not full-viewport.
3. Hero H1 left-aligned and vertically centred. Logo stays in the header, never in the hero.
4. White text on dark heroes via a gradient scrim (clear top to dark bottom), not a flat box. Dark text on light heroes.
5. Service businesses get a compact quote form on the right of `hero-photo`. Brand/product/food sites do not.
6. Call and quote are different actions. Never two identical CTAs.
7. Mobile hamburger is three `<span>` lines and animates to an X.
8. No wavy/squiggle lines, no grainy texture stripes, no decoration touching text, buttons, images or fields.
9. No giant phone numbers and no repeating the same phone/info several times in one view.
10. No oversized type, no stock/outline icon rows, no fake dashboards or stat cards.
11. No cream + terracotta / purple-gradient "AI default" look. Palette: one deep, one light, one accent used sparingly.
12. Alternate section layouts. Roughly 80-120px section padding on desktop, 48-64px on mobile.
13. Images: sharp, whole subject in frame, `loading="lazy"` (except LCP hero), width/height set. Never repeat the hero image in the next section.
14. Scroll reveals must still show if JS fails (no content stuck at opacity 0).
15. Process sections are a visual path with numbered steps, not a plain table.
16. Videos play inline with a clean facade. No YouTube overlay cards that open a new tab.
17. Forms are front end only until Max wires sending.
18. Before push: check 1440 / 1024 / 768 / 390 for clipped text, horizontal scroll, dead half-heroes, contrast and overlaps.

## Stack notes

- Vite 6 + `vite-plugin-handlebars`
- `src/styles.css`, `src/themes.css`, `src/main.js`
- Assets in `public/images/` and `public/fonts/`
- `netlify.toml` publish `dist`
- GitHub Pages workflow uses `actions/upload-pages-artifact` + `actions/deploy-pages` on push to `main`
