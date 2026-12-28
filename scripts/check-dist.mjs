// Checks the built site: internal links, anchors, images, headings and private strings.
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';

// The only email address that may appear on the site.
const publicEmail = 'lauracamillemahoney@gmail.com';

const files = (await readdir('dist', { recursive: true })).filter((f) => /\.(html|js|css|svg)$/.test(f));
const pages = files.filter((f) => f.endsWith('.html'));
const docs = new Map();
for (const f of pages) docs.set(f, new JSDOM(await readFile(path.join('dist', f), 'utf8')).window.document);

const problems = [];
const pageFor = (pathname) => (pathname === '/' ? 'index.html' : path.join(pathname.slice(1), 'index.html'));

for (const [file, doc] of docs) {
  const fail = (message) => problems.push(`${file}: ${message}`);
  if (doc.querySelectorAll('h1').length !== 1) fail('needs exactly one h1');
  if (!doc.title) fail('has no title');
  const shareImage = doc.querySelector('meta[property="og:image"]')?.content;
  if (!shareImage || !existsSync(path.join('dist', new URL(shareImage).pathname))) fail('missing share image');
  let level = 0;
  for (const h of doc.querySelectorAll('h1,h2,h3,h4')) {
    const next = Number(h.tagName[1]);
    if (next > level + 1) fail(`heading level skipped at "${h.textContent}"`);
    level = next;
  }
  for (const img of doc.querySelectorAll('img')) {
    if (!img.alt) fail(`image without alt text: ${img.src}`);
    for (const src of [img.getAttribute('src'), ...img.srcset.split(',').map((s) => s.trim().split(' ')[0])])
      if (!existsSync(path.join('dist', src))) fail(`missing image ${src}`);
  }
  for (const a of doc.querySelectorAll('a')) {
    const href = a.getAttribute('href');
    if (href.startsWith('https://') || href === `mailto:${publicEmail}`) continue;
    const [pathname, hash] = href.split('#');
    const target = pathname ? docs.get(pageFor(pathname)) : doc;
    if (!target) fail(`broken link ${href}`);
    else if (hash && !target.getElementById(hash)) fail(`missing anchor ${href}`);
  }
}

const forbidden = {
  'API key': /sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|appid=/,
  'local path': /\/Users\//,
  'email address': /[\w.+-]+@(gmail|me|icloud|yahoo)\.com/,
  'private repository': /github\.com\/laura-mahoney\/meridian/,
};
for (const f of files) {
  const text = (await readFile(path.join('dist', f), 'utf8')).replaceAll(publicEmail, '');
  for (const [name, pattern] of Object.entries(forbidden)) if (pattern.test(text)) problems.push(`${f}: contains ${name}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages and ${files.length} files: no problems.`);
