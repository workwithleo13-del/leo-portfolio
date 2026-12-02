# Work With Leo preview

This branch contains the portrait-led Work With Leo preview. It shows the studio's services, workflow studies, interface concepts and a toolkit with locally stored official brand marks. The former project archive and repeated project images have been removed.

## Build

```sh
npm ci
npm run build
npm run preview
```

The preview build uses `src/app.jsx` and `src/extras.jsx` through `scripts/build.mjs`. `index.html` points to the generated `dist/Asset/dist/app.js` and `app.css`. `src/App.tsx` and the older Vite sections are legacy files and are not part of this preview build.

The preview includes a `noindex,nofollow` robots directive. Contact details are blank in `src/data/profile.json`, so the form does not send a message. The workflow, film comparison and scanner are labeled concept demonstrations.

See [LOGO-SOURCES.md](LOGO-SOURCES.md) for the toolkit artwork sources.
