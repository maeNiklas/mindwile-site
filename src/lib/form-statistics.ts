export type SavedForm = { id: string; form: string; created_at: string };

export function summarizeSavedForms(rows: SavedForm[], now = new Date()) {
  const format = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit' });
  const start = new Date(`${format.format(now)}T12:00:00Z`);
  start.setUTCDate(start.getUTCDate() - 29);
  const firstDay = start.toISOString().slice(0, 10);
  const seen = new Set<string>();
  const counts = new Map<string, number>();
  for (const row of rows) {
    if (seen.has(row.id) || Date.parse(row.created_at) > now.getTime() || format.format(new Date(row.created_at)) < firstDay) continue;
    seen.add(row.id);
    counts.set(row.form, (counts.get(row.form) ?? 0) + 1);
  }
  return { total: seen.size, forms: Array.from(counts, ([form, count]) => ({ form, count })).sort((a, b) => b.count - a.count || a.form.localeCompare(b.form)) };
}