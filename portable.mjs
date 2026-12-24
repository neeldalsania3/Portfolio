import { rm, mkdir, copyFile, cp, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages, origin } from './node_modules/.portfolio-render/render.js';

// Directory indexes let static hosts serve deep links without SPA rewrites.
const output = 'node_modules/.portfolio-upload';
await rm(output, {recursive: true, force: true});
const { headers, rewrites } = JSON.parse(await readFile('vercel.json', 'utf8'));
const policy = headers[0].headers.find(item => item.key === 'Content-Security-Policy').value
  .replace("frame-ancestors 'none'; ", '');
const security = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"><meta name="referrer" content="strict-origin-when-cross-origin">';
await mkdir(output, { recursive: true });
for (const file of await readdir('dist', { withFileTypes: true })) {
  if (file.isFile() && !file.name.endsWith('.html')) {
    await copyFile(join('dist', file.name), join(output, file.name));
  }
}
await cp('dist/assets', join(output, 'assets'), {recursive: true});
for (const { path } of pages) {
  const source = 'dist' + (path || '/index') + '.html';
  const directory = join(output, path);
  await mkdir(directory, { recursive: true });
  const html = await readFile(source, 'utf8');
  await writeFile(join(directory, 'index.html'), html.replace('<head>', '<head>' + security));
}
// Static hosts without response header rules need a browser download fallback.
const resume = rewrites.find(rule => rule.source === '/resume').destination;
const resumeDir = join(output, 'resume');
await mkdir(resumeDir, { recursive: true });
await writeFile(join(resumeDir, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">${security}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Neel Dalsania | Resume</title>
<script defer src="/resume/download.js"></script></head>
<body><p>If the download doesn’t start, <a href="${resume}" download>download the resume PDF</a>.</p></body></html>`);
await writeFile(join(resumeDir, 'download.js'), 'document.querySelector("a[download]").click();\n');
if (!origin) console.log('Portable build uses relative metadata. Set VITE_SITE_URL to include a domain sitemap.');
