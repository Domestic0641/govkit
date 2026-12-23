// Pure target/header text helpers. No I/O imports.
export const firstLine = e => String(e?.message ?? e).split('\n')[0];
export const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
// An approval entry that agrees only what is wanted (the Intent), never the plan. `intent` is what advance writes; the rest are older spellings.
export const INTENT_ONLY = ['intent', 'what is wanted', 'the item', 'intent approved and planning'];
export const isIntentYes = e => INTENT_ONLY.includes(hv(e, 'approved'));
export function setHeader(raw, key, value) {
  const lines = raw.split('\n');
  let end = lines.indexOf(''); if (end < 0) end = lines.length;
  const i = lines.slice(0, end).findIndex(l => l === `${key}:` || l.startsWith(`${key}: `)), line = value === '' ? `${key}:` : `${key}: ${value}`;
  if (i >= 0) lines[i] = line; else lines.splice(end, 0, line);
  return lines.join('\n');
}
