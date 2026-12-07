# Work With Leo

Independent web design and development portfolio built with React and Vite.

## Run locally

```bash
npm ci
npm run dev
```

`npm run build` creates the production site in `dist/`. `npm run lint` checks the active experience components. The active entry is `src/Experience.jsx`; older experiments in `src/` remain as project history and are not part of this build.

## Motion

The hero's optional 3D field uses Three.js and loads separately from the main page. GSAP animates the page's short reveals. Lenis coordinates smooth scrolling with ScrollTrigger. The Motion switch saves its setting locally. System reduced-motion preferences take precedence. When motion is off or WebGL cannot start, a static hero visual remains, and the page uses native scrolling.

## Content

The contact details and portrait come from `src/data/profile.json` and `public/images/leo-portrait.webp`. Kaviaalaya.in is presented as a previously shared live work sample; this portfolio does not claim an unverified role or outcome. Aero Drift is labeled as an independent study. The contact form opens an email or WhatsApp draft and does not send from the page.

## Design references

The design research used the official live sites of [Lama Lama](https://lamalama.com/), [Nothin’](https://www.noth.in/), [Pacôme Pertant](https://pacomepertant.com/) and [Lenis](https://lenis.dev/). These are third-party references, not Work With Leo projects.
