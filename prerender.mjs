import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pages, pageHead, origin, render } from './node_modules/.portfolio-render/render.js';

const template = await readFile('dist/index.html', 'utf8');
for (const { path } of pages) {
  const target = 'dist' + (path || '/index') + '.html';
  const content = await render(path);
  const html = template
    .replace('<!--page-head-->', () => pageHead(path, origin))
    .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
  if (!html.includes('<h1') || !html.includes('rel="canonical"')) throw Error('Missing HTML for ' + path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
await copyFile("node_modules/@fontsource-variable/inter/LICENSE", "dist/inter-license.txt");
if (origin) {
const urls = pages.map(({path}) => '  <url><loc>' + origin + (path || '/') + '</loc></url>');
await writeFile('dist/sitemap.xml', ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'));
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
} else {
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n');
}
console.log('Rendered ' + pages.length + ' static portfolio pages at ' + origin);
