const CTRL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Strip control chars and angle brackets, collapse spaces, trim and cap length. */
export const clean = (s: string, max: number) =>
  s.replace(CTRL, '').replace(/[<>]/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, max);

/** Only allow https/mailto/tel or same-site relative links; block javascript:, data:, vbscript:. */
export function safeUrl(u: string): string {
  if ((u.startsWith('/') && !u.startsWith('//')) || u.startsWith('#')) return u;
  try {
    const p = new URL(u);
    return ['https:', 'mailto:', 'tel:'].includes(p.protocol) ? p.href : '#';
  } catch { return '#'; }
}

export function buildWaUrl(number: string, text: string): string | null {
  const digits = number.replace(/\D/g, '');
  if (!/^\d{8,15}$/.test(digits)) return null;
  return safeUrl(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`);
}

export const fill = (tpl: string, v: Record<string, string>) =>
  tpl.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');
