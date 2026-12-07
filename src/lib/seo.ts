/** Match the extensionless URLs in Astro's sitemap and Netlify's pretty URLs. */
export function canonicalPath(pathname: string): string {
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  return clean === '/' ? '/' : clean.replace(/\/+$/, '');
}
