# Work With Leo preview

This branch contains the portrait-led Work With Leo freelancer preview. It leads with client problems, services and a direct contact route, then shows the tools and working process. The former project archive and repeated project images have been removed.

## Build

```sh
npm ci
npm run build
npm run preview
```

The preview build uses `src/fresh.jsx` and `src/fresh.css` through `scripts/build.mjs`. `index.html` points to the generated `dist/Asset/dist/app.js` and `app.css`. The earlier page files and Vite sections are retained as legacy files and are not part of this preview build.

The preview includes a `noindex,nofollow` robots directive. Contact links open email or WhatsApp; the visitor writes and sends their message in that app. The contact number is formatted with India's `+91` country code for WhatsApp.

See [LOGO-SOURCES.md](LOGO-SOURCES.md) for the toolkit artwork sources.
