export function calcEmi(p: number, ratePct: number, years: number) {
  const n = Math.max(1, Math.round(years * 12)), r = ratePct / 1200;
  const emi = r === 0 ? p / n : (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const total = emi * n;
  return { emi: Math.round(emi), total: Math.round(total), interest: Math.round(total - p) };
}
export const inr = (n: number) => 'Rs. ' + Math.round(n).toLocaleString('en-IN');
export const clamp = (v: number, lo: number, hi: number) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo);
