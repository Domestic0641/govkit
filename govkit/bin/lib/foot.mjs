// A record that carries its header at the foot: an item, a capability purpose, a follow-up. The file is `# <title>`, the body,
// then `## Record` and one `- key: value` line for each header key. (A ledger entry keeps its header at the head: records.mjs.)
// The entry these functions give has the shape of a ledger entry ({number, header, body, raw}), so that validateEntry reads both.
export const FOOT = '## Record';
const KEYLINE = /^- ([a-z][a-z-]*):(?: (.*))?$/;
const keyLine = (key, value) => (value === '' || value == null ? `- ${key}:` : `- ${key}: ${value}`);

// The entry of a text with a foot, or null when it has none or a line under it is not "- key: value".
export function footEntry(text) {
  text = String(text ?? '').replace(/\r\n/g, '\n');
  const lines = text.split('\n'), at = lines.lastIndexOf(FOOT);
  if (at < 0) return null;
  const header = [];
  for (const l of lines.slice(at + 1)) {
    if (!l.trim()) continue;
    const m = KEYLINE.exec(l);
    if (!m) return null;
    header.push({key: m[1], value: m[2] ?? ''});
  }
  if (!header.length) return null;
  const n = header.find(h => h.key === 'entry')?.value.trim();
  return {number: /^\d+$/.test(n ?? '') ? Number(n) : null, header, body: lines.slice(0, at).join('\n'), raw: text};
}
export const titleOf = text => /^# (.+?)\s*$/m.exec(String(text ?? ''))?.[1] ?? '';

// The text with one header line set (added at the end of the foot when it is absent).
export function setFoot(raw, key, value) {
  const lines = String(raw).split('\n'), at = lines.lastIndexOf(FOOT);
  if (at < 0) return raw;
  const line = keyLine(key, value), i = lines.findIndex((l, k) => k > at && (l === `- ${key}:` || l.startsWith(`- ${key}: `)));
  if (i >= 0) lines[i] = line;
  else { let end = lines.length; while (end > at + 1 && !lines[end - 1].trim()) end--; lines.splice(end, 0, line); }
  return lines.join('\n');
}
// A body (title and sections) and header pairs [[key, value]] as a file.
export const footText = (body, pairs) => `${String(body).replace(/\n+$/, '')}\n\n${FOOT}\n${pairs.map(([k, v]) => keyLine(k, v)).join('\n')}\n`;

// What a new text changes in an old one beyond the `status` and `note` lines of the foot: an array of messages.
export function footChanges(oldText, newText) {
  const a = footEntry(oldText), b = footEntry(newText);
  if (!a || !b) return [`${a ? 'the new text' : 'the old text'} has no "${FOOT}" foot`];
  const out = [], fixed = e => e.header.filter(h => h.key !== 'status' && h.key !== 'note').map(h => `${h.key}: ${h.value}`);
  if (a.body !== b.body && !mergeBlocksAdded(a.body, b.body)) out.push('its text above the foot was changed');
  if (JSON.stringify(fixed(a)) !== JSON.stringify(fixed(b))) out.push('its header was changed (only "status" and "note" lines may change)');
  return out;
}

// The heading of a block a merge appends to a follow-up's body: `## Merged from <id>`. A block runs to the next `## ` heading.
export const MERGED_HEADING = /^## Merged from [a-z0-9][a-z0-9-]*$/;
// Whether the new body is the old one with only `## Merged from <id>` blocks appended (blank lines about them are part of the block).
export function mergeBlocksAdded(oldBody, newBody) {
  const a = String(oldBody ?? '').replace(/\n+$/, ''), b = String(newBody ?? '').replace(/\n+$/, '');
  if (a === b) return true;
  if (!b.startsWith(a) || (a !== '' && b[a.length] !== '\n')) return false;
  const heads = b.slice(a.length).split('\n').filter(l => /^## /.test(l));
  return heads.length > 0 && heads.every(h => MERGED_HEADING.test(h));
}
// The text with a `## Merged from <id>` block of these lines added to the body, before the foot.
export function appendMergedBlock(raw, id, lines) {
  const split = String(raw).replace(/\r\n/g, '\n').split('\n'), at = split.lastIndexOf(FOOT);
  if (at < 0) return raw;
  const body = split.slice(0, at);
  while (body.length && !body.at(-1).trim()) body.pop();
  return [...body, '', `## Merged from ${id}`, ...lines, '', ...split.slice(at)].join('\n');
}
