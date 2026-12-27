// Writes one HTML file per route, so direct links work on any static host
// and pages are readable without JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const { pageMeta, render, routes } = await import('../.ssr/entry-server.js');
const template = await readFile('dist/index.html', 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function write(route, file) {
  const { title, description } = pageMeta(route);
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
  ].join('\n    ');
  const html = template
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, () => meta)
    .replace('<!--app-->', () => render(route));
  const target = path.join('dist', file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log(`prerendered ${target}`);
}

for (const route of routes) await write(route, path.join(route, 'index.html'));
await write('/404', '404.html');
await rm('.ssr', { recursive: true });
