// Validate actual production output, not only helper implementation.
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const sitemap = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
for (const url of urls) {
  const {pathname} = new URL(url);
  const file = pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`;
  const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
  assert.equal(canonical, url, `${pathname}: sitemap and canonical must agree`);
  assert.ok(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(html), `${pathname}: sitemap must exclude noindex pages`);
}
console.log(`SEO: all ${urls.length} sitemap URLs have matching canonicals and indexable HTML.`);
