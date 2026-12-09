import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export type Content = Record<string, Record<string, string>>;
export type Faq = { q: string; a: string };

/** Safe fallbacks used when a key (or the whole file) is missing. */
const DEFAULTS: Content = {
  GLOBAL: {
    BRAND: 'Your Consultancy', PHONE: '+91 98204 11223', EMAIL: 'advisory@yourconsultancy.in',
    CTA_BOOK: 'Book a Consultation', WHATSAPP_NUMBER: '919820411223',
    WHATSAPP_TEMPLATE: "Hello {brand}, I'd like to book a consultation.\nName: {name}\nPhone: {phone}\nLoan amount: {amount}\n\n{message}",
    FAQ_TITLE: 'Frequently Asked Questions'
  },
  HOME: { HERO_TITLE: 'Your dream home, made\neasy with the right home loan' },
  EMI: { DEFAULT_AMOUNT: '3000000', DEFAULT_RATE: '8.5', DEFAULT_YEARS: '20' },
  CONTACT: {
    QUESTION_1: 'What documents do I need for a home loan?',
    QUESTION_2: 'Can you help me transfer my existing loan to a lower rate?',
    QUESTION_3: 'What is the maximum loan amount I am eligible for?'
  }
};

export function parseContent(raw: string): Content {
  const out: Content = {};
  let page = 'GLOBAL';
  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const head = /^#\s*PAGE:\s*([A-Za-z0-9_-]+)/i.exec(line);
    if (head) { page = head[1].toUpperCase(); out[page] ??= {}; continue; }
    if (!line || line.startsWith('#')) continue;
    const m = /^([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (!m) continue;
    let val = m[2];
    if (val.startsWith('"') && !(val.length > 1 && val.endsWith('"') && !val.endsWith('\\"'))) {
      while (i + 1 < lines.length) { // multiline quoted value
        val += '\n' + lines[++i];
        if (lines[i].trimEnd().endsWith('"')) break;
      }
    }
    val = val.trim();
    if (val.length > 1 && val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    (out[page] ??= {})[m[1]] = val.replace(/\\n/g, '\n').replace(/\\"/g, '"');
  }
  return out;
}

export function loadContent(): Content {
  let parsed: Content = {};
  try { parsed = parseContent(readFileSync(resolve(process.cwd(), 'src/data/content.txt'), 'utf8')); }
  catch { /* fall back to defaults */ }
  const merged: Content = {};
  for (const p of new Set([...Object.keys(DEFAULTS), ...Object.keys(parsed)]))
    merged[p] = { ...DEFAULTS[p], ...parsed[p] };
  for (const p of ['GLOBAL', 'HOME', 'ABOUT', 'LOANS', 'EMI', 'CONTACT']) merged[p] ??= {};
  return merged;
}

export function faqs(c: Content): Faq[] {
  const g = c.GLOBAL, list: Faq[] = [];
  for (let n = 1; n <= 10; n++) if (g[`FAQ_${n}_Q`] && g[`FAQ_${n}_A`]) list.push({ q: g[`FAQ_${n}_Q`], a: g[`FAQ_${n}_A`] });
  return list;
}
