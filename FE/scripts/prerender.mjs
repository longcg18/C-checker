import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const serverEntry = resolve(root, '.prerender', 'entry-server.js');

// pdfjs is imported by the upload UI even though prerendered public pages never
// execute PDF parsing. Minimal constructors keep its module initialization safe
// in Node without adding a browser runtime to the build.
if (!globalThis.DOMMatrix) globalThis.DOMMatrix = class DOMMatrix {};
if (!globalThis.Path2D) globalThis.Path2D = class Path2D {};
if (!globalThis.ImageData) globalThis.ImageData = class ImageData {};

const { render, PAGE_META } = await import(pathToFileURL(serverEntry).href);
const shell = await readFile(resolve(dist, 'index.html'), 'utf8');
const siteUrl = 'https://www.c-checker.io.vn';

const escapeAttr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

for (const [route, { title, description }] of Object.entries(PAGE_META)) {
  const canonical = `${siteUrl}${route === '/' ? '/' : route}`;
  let html = shell
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${escapeAttr(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/s, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*">/s, `<meta property="og:title" content="${escapeAttr(title)}">`)
    .replace(/<meta property="og:description"\s+content="[^"]*">/s, `<meta property="og:description" content="${escapeAttr(description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/s, `<meta property="og:url" content="${canonical}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/s, `<meta name="twitter:title" content="${escapeAttr(title)}">`)
    .replace(/<meta name="twitter:description"\s+content="[^"]*">/s, `<meta name="twitter:description" content="${escapeAttr(description)}">`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${render(route)}</div>`);

  const output = route === '/' ? resolve(dist, 'index.html') : resolve(dist, route.slice(1), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, 'utf8');
}

await rm(resolve(root, '.prerender'), { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(PAGE_META).length} public routes.`);
