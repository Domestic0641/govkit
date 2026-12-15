// Pure capability matching helpers shared by research.mjs and start-inputs.mjs. No I/O imports.
const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const asList = v => v === undefined || v === null ? [] : typeof v === 'string' ? [v] : [...v];
const SEARCH = /[a-z0-9][a-z0-9_-]*/gi;
// Whole-token match: a capability or plan/item name appears in `concerns`, delimited by whitespace or punctuation.
// Hyphens and underscores stay inside a token so a capability name like `notes` does not match `notes-extra`.
export function matchCapabilities(concerns, caps, names = []) {
  const tokens = new Set((collapse(concerns).toLowerCase().match(SEARCH) ?? []));
  if (!tokens.size) return false;
  return [...asList(caps), ...asList(names)].some(c => { const t = collapse(c).toLowerCase(); return t !== '' && tokens.has(t); });
}
export {collapse, asList};
