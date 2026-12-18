import type { Content, Faq } from './parse-content';

/** URL → content page key. Paths must match the route folders in src/routes. */
export const PAGE_BY_PATH: Record<string, string> = {
  '/': 'HOME', '/about-us': 'ABOUT', '/loans': 'LOANS', '/emi-calculator': 'EMI', '/contact-us': 'CONTACT'
};
export const PATH_BY_PAGE: Record<string, string> = Object.fromEntries(Object.entries(PAGE_BY_PATH).map(([p, k]) => [k, p]));
const CRUMB: Record<string, string> = { HOME: 'Home', ABOUT: 'About Us', LOANS: 'Loan Solutions', EMI: 'EMI Calculator', CONTACT: 'Contact Us' };
const PAGE_TYPE: Record<string, string> = { HOME: 'WebPage', ABOUT: 'AboutPage', LOANS: 'WebPage', EMI: 'WebPage', CONTACT: 'ContactPage' };

export const siteOrigin = (c: Content, fallback: string) => (c.GLOBAL.SITE_URL || fallback).trim().replace(/\/+$/, '');

export type Seo = {
  title: string; description: string; canonical: string; origin: string;
  robots: string; jsonLd: string; image?: string;
};

/** Title, description, canonical and JSON-LD for one page, taken from content.txt. */
export function buildSeo(c: Content, key: string | null, urlOrigin: string, faqList: Faq[]): Seo {
  const g = c.GLOBAL, origin = siteOrigin(c, urlOrigin);
  if (!key) return { title: `Page not found │ ${g.BRAND}`, description: g.META_DESC ?? '', canonical: origin + '/', origin, robots: 'noindex, follow', jsonLd: '' };

  const p = c[key] ?? {}, path = PATH_BY_PAGE[key], url = origin + (path === '/' ? '/' : path);
  const title = p.META_TITLE || g.META_TITLE || g.BRAND, description = p.META_DESC || g.META_DESC || '';
  const phone = '+' + (g.WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const hours = { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: '00:00', closes: '23:59' };
  const bizId = origin + '/#business', siteId = origin + '/#website', pageId = url + '#webpage';

  const business: Record<string, unknown> = {
    '@type': 'FinancialService', '@id': bizId, name: g.BRAND, url: origin + '/', description: g.BUSINESS_DESC,
    telephone: phone, foundingDate: g.FOUNDING_YEAR, priceRange: g.PRICE_RANGE,
    address: { '@type': 'PostalAddress', streetAddress: g.STREET, addressLocality: g.CITY, addressRegion: g.STATE, postalCode: g.POSTAL_CODE, addressCountry: 'IN' },
    areaServed: { '@type': 'City', name: g.CITY },
    openingHoursSpecification: hours,
    contactPoint: { '@type': 'ContactPoint', telephone: phone, contactType: 'customer service', areaServed: 'IN', hoursAvailable: hours }
  };
  if (g.EMAIL) { business.email = g.EMAIL; (business.contactPoint as Record<string, unknown>).email = g.EMAIL; }

  const crumbs = [{ '@type': 'ListItem', position: 1, name: CRUMB.HOME, item: origin + '/' }];
  if (key !== 'HOME') crumbs.push({ '@type': 'ListItem', position: 2, name: CRUMB[key], item: url });

  const graph: Record<string, unknown>[] = [
    business,
    { '@type': 'WebSite', '@id': siteId, url: origin + '/', name: g.BRAND, inLanguage: 'en-IN', publisher: { '@id': bizId } },
    { '@type': PAGE_TYPE[key], '@id': pageId, url, name: title, description, inLanguage: 'en-IN', isPartOf: { '@id': siteId }, about: { '@id': bizId }, breadcrumb: { '@id': url + '#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs }
  ];

  if (key === 'LOANS') {
    const items = [1, 2, 3, 4, 5].filter((n) => p[`P${n}_TITLE`]).map((n, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Service', name: p[`P${n}_TITLE`], description: [p[`P${n}_TAG`], p[`P${n}_B1`], p[`P${n}_B2`], p[`P${n}_B3`]].filter(Boolean).join('. '), serviceType: 'Loan consultancy', provider: { '@id': bizId }, areaServed: { '@type': 'City', name: g.CITY } }
    }));
    graph.push({ '@type': 'ItemList', '@id': url + '#services', name: p.TITLE, itemListElement: items });
  }
  if (key === 'EMI') {
    graph.push({ '@type': 'WebApplication', '@id': url + '#calculator', name: p.TITLE, description: p.SUB, url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: 'en-IN', provider: { '@id': bizId } });
  }
  if (faqList.length) {
    graph.push({
      '@type': 'FAQPage', '@id': url + '#faq', url, name: p.FAQ_TITLE, inLanguage: 'en-IN', isPartOf: { '@id': pageId }, about: { '@id': bizId },
      mainEntity: faqList.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    });
  }
  // "<" is escaped so the JSON can never close the <script> tag early.
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return { title, description, canonical: url, origin, robots: 'index, follow', jsonLd };
}
