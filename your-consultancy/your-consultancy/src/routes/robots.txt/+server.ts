export const prerender = true;
import { loadContent } from '$lib/server/parse-content';
import { siteOrigin } from '$lib/server/seo';

export const GET = ({ url }) => {
  const origin = siteOrigin(loadContent(), url.origin);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
};
