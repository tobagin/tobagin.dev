import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'cheerio';

const root = new URL('../dist/', import.meta.url);
const site = 'https://tobagin.dev';
const files = await readdir(root, { recursive: true });
const html = new Map();
for (const file of files.filter((name) => name.endsWith('.html'))) {
  const $ = load(await readFile(new URL(file, root)));
  html.set(file, $);
}

const errors = [];
const external = new Set();
for (const [file, $] of html) {
  const page = new URL(file.replace(/(?:^|\/)index\.html$/, '/').replace(/^\/+/, ''), site + '/');
  for (const el of $('[href], img[src], script[src], meta[property="og:image"]')) {
    const raw = $(el).attr('href') ?? $(el).attr('src') ?? $(el).attr('content');
    if (!raw) continue;
    const url = new URL(raw, page);
    if (!['https:', 'http:'].includes(url.protocol)) continue;
    if (url.origin !== site) {
      url.hash = '';
      external.add(url.href);
      continue;
    }
    const pathname = decodeURIComponent(url.pathname).replace(/^\//, '');
    const target = pathname.endsWith('/') || pathname === '' ? join(pathname, 'index.html') : pathname;
    if (!await stat(new URL(target, root)).then((entry) => entry.isFile(), () => false)) {
      errors.push(`${file}: ${raw} has no output file`);
      continue;
    }
    if (url.hash && html.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!html.get(target)('[id]').toArray().some((element) => element.attribs.id === id)) errors.push(`${file}: ${raw} has no matching anchor`);
    }
  }
}

if (process.argv.includes('--external')) {
  for (const url of external) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
      await response.body?.cancel();
      if (!response.ok) errors.push(`${url}: HTTP ${response.status}`);
    } catch (error) {
      errors.push(`${url}: ${error.message}`);
    }
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated links in ${html.size} pages.`);
}
