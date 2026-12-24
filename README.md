# Neel Dalsania portfolio

Run npm ci and npm run dev with Node 22.12+ or 24. Edit the content in src/data/portfolio.ts.

## Static hosting

Run npm run build and npm run portable. Extract the upload ZIP or copy the contents of node_modules/.portfolio-upload into the site's web root. The top-level index.html, assets folder and page directories must be together. Keep private documents, source files and environment files outside the web root.

For Vercel, deploy the source using npm run build and dist as the output directory. The project includes vercel.json for clean URLs and HTTP headers.

## Optional settings

Set VITE_SITE_URL to the public HTTPS origin before building to generate a sitemap and absolute canonical and sharing URLs. Without it, the site uses root-relative URLs and does not advertise a sitemap.

The contact form opens a draft in the visitor's email app. To use Web3Forms instead, set VITE_WEB3FORMS_ACCESS_KEY before building and configure the provider's form settings. Only use client-safe values in VITE_ variables.

## Checks

Run npm run lint, npm run build, npm run preview and npm audit. For a fresh portable export, use a clean staging directory. Test deep links, theme switching, project navigation and contact form behavior.
