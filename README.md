# Work With Leo preview

This branch contains the portrait-led Work With Leo freelancer preview. It leads with client problems, services and a direct contact route, then shows the tools and working process. The former project archive and repeated project images have been removed.

## Build

```sh
npm ci
npm run build
npm run preview
```

The preview build uses `src/app.jsx` and `src/extras.jsx` through `scripts/build.mjs`. `index.html` points to the generated `dist/Asset/dist/app.js` and `app.css`. `src/App.tsx` and the older Vite sections are legacy files and are not part of this preview build.

The preview includes a `noindex,nofollow` robots directive. The contact form opens a prepared email or WhatsApp draft; the visitor reviews and sends it in that app. The contact number is formatted with India's `+91` country code for WhatsApp.

See [LOGO-SOURCES.md](LOGO-SOURCES.md) for the toolkit artwork sources.
