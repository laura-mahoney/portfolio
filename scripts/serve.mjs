// Previews dist/ the way a static host serves it, including real 404s.
// (`vite preview` would hide broken routes by falling back to the home page.)
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve('dist');
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
};
const isFile = (f) => stat(f).then((s) => s.isFile(), () => false);

http
  .createServer(async (req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    const target = path.join(root, path.normalize(pathname));
    let file = path.join(root, '404.html');
    let status = 404;
    for (const candidate of [target, path.join(target, 'index.html')]) {
      if (candidate.startsWith(root + path.sep) && (await isFile(candidate))) {
        file = candidate;
        status = 200;
        break;
      }
    }
    res.writeHead(status, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  })
  .listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
