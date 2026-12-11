// Post-build step for hosting under a sub-path (GitHub Pages project site: /repurpose-v2-test/).
// The pages use root-relative URLs everywhere (/original/img/…, /v2, /platform) because they were ported 1:1 from
// Webflow. Astro's `base` only prefixes the assets it bundles itself, so this rewrites the rest in dist/:
//   - HTML attributes: src, href, srcset, poster, action
//   - url(/…) in CSS files and in inline <style> / style="" in HTML
// Skips protocol-relative (//…) URLs and anything already starting with the base. Run after `astro build`:
//   SITE_BASE=/repurpose-v2-test node scripts/rebase-dist.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const BASE = (process.env.SITE_BASE || '').replace(/\/$/, '');
if (!BASE) {
  console.log('rebase-dist: SITE_BASE not set, nothing to do');
  process.exit(0);
}
const DIST = new URL('../dist/', import.meta.url).pathname;

const prefix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(BASE + '/') && url !== BASE ? BASE + url : url);
const rewriteCssUrls = (text) => text.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (m, q, u) => `url(${q}${prefix(u)}${q})`);
const rewriteHtml = (html) =>
  rewriteCssUrls(
    html
      .replace(/\b(src|href|poster|action)=(["'])(\/[^"']*)\2/g, (m, attr, q, u) => `${attr}=${q}${prefix(u)}${q}`)
      .replace(/\bsrcset=(["'])([^"']*)\1/g, (m, q, set) =>
        `srcset=${q}${set
          .split(',')
          .map((part) => part.replace(/^(\s*)(\S+)/, (mm, sp, u) => sp + prefix(u)))
          .join(',')}${q}`,
      ),
  );

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let html = 0;
let css = 0;
for await (const file of walk(DIST)) {
  const ext = extname(file);
  if (ext === '.html') {
    const t = await readFile(file, 'utf8');
    await writeFile(file, rewriteHtml(t));
    html++;
  } else if (ext === '.css') {
    const t = await readFile(file, 'utf8');
    await writeFile(file, rewriteCssUrls(t));
    css++;
  }
}
console.log(`rebase-dist: prefixed root-relative URLs with ${BASE} in ${html} HTML and ${css} CSS files`);
