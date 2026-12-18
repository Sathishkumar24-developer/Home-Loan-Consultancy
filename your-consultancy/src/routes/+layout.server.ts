import { faqs, loadContent } from '$lib/server/parse-content';
import { buildSeo, PAGE_BY_PATH } from '$lib/server/seo';

export const load = ({ url }) => {
  const content = loadContent();
  const key = PAGE_BY_PATH[url.pathname] ?? null;
  const pageFaqs = key ? faqs(content, key) : [];
  const seo = buildSeo(content, key, url.origin, pageFaqs);
  // FAQ_* and META_* keys are delivered through `faqs` / `seo`, so keep them out of the client payload twice.
  const slim = Object.fromEntries(Object.entries(content).map(([page, sec]) => [page, Object.fromEntries(Object.entries(sec).filter(([k]) => !/^FAQ_\d+_[QA]$/.test(k)))]));
  return { content: slim, faqs: pageFaqs, seo };
};
