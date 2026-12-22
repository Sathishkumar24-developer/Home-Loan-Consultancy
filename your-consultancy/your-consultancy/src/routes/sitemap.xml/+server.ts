export const prerender = true;
import { loadContent } from '$lib/server/parse-content';
import { PAGE_BY_PATH, siteOrigin } from '$lib/server/seo';

export const GET = ({ url }) => {
  const origin = siteOrigin(loadContent(), url.origin);
  const urls = Object.keys(PAGE_BY_PATH).map((p) => `  <url><loc>${origin}${p === '/' ? '/' : p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
};
