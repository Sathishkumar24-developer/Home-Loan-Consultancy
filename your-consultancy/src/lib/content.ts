/** Client-safe helper: collect numbered entries (PREFIX_1_FIELD, PREFIX_2_FIELD, …) from a content section. */
export function list<F extends string>(sec: Record<string, string>, prefix: string, fields: readonly F[], max = 12): Record<F, string>[] {
  const out: Record<F, string>[] = [];
  for (let n = 1; n <= max; n++) {
    if (!sec[`${prefix}_${n}_${fields[0]}`]) continue;
    const row = {} as Record<F, string>;
    for (const f of fields) row[f] = sec[`${prefix}_${n}_${f}`] ?? '';
    out.push(row);
  }
  return out;
}
