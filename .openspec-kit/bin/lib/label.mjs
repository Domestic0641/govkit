// The session label's shape and the session's name (framework.md, command session-label). Names no harness.
export const NAME_LIMIT = 120;
const KEYS = {GOVERNED: ['target', 'action'], DIRECT: ['scope'], OPERATE: ['operation']};
const OPTIONAL = {GOVERNED: ['direction']};   // R2a D3: the owner's words, or `route <commit>` / `follow-up <id>`; the session name ignores it

// Parses label lines. Returns {label} or {error, line}: the shape checks of A4b's stand-in.
export function parseLabel(text) {
  const lines = String(text).split('\n').map(l => l.trim()).filter(Boolean);
  const pairs = [];
  for (const l of lines) {
    const m = /^([a-z]+):\s*(.+)$/.exec(l);
    if (!m) return {error: `not a "key: value" line`, line: l};
    pairs.push([m[1], m[2].trim()]);
  }
  if (!pairs.length || pairs[0][0] !== 'mode') return {error: 'the first line must be mode', line: lines[0] ?? '(empty)'};
  const keys = KEYS[pairs[0][1]];
  if (!keys) return {error: 'mode must be GOVERNED, DIRECT or OPERATE', line: lines[0]};
  const rest = pairs.slice(1).map(p => p[0]), opt = OPTIONAL[pairs[0][1]] ?? [];
  if (rest.length !== new Set(rest).size || rest.some(k => !keys.includes(k) && !opt.includes(k)) || keys.some(k => !rest.includes(k))) return {error: `mode ${pairs[0][1]} needs exactly: ${keys.join(', ')}`, line: lines.find(l => !/^mode:/.test(l)) ?? lines[0]};
  const label = Object.fromEntries(pairs);
  if (label.mode === 'GOVERNED' && !/^(change|idea) \S+$/.test(label.target)) return {error: 'target must be "change <name>" or "idea <slug>"', line: `target: ${label.target}`};
  return {label};
}
export const labelText = label => !label ? 'no label' : ['mode', ...KEYS[label.mode], ...(OPTIONAL[label.mode] ?? []).filter(k => label[k])].map(k => `${k}: ${label[k]}`).join('\n');

// <profile> · <action> · <target>, DIRECT · <scope> or OPERATE · <operation>, cut to 120 characters.
export function sessionName(label, profile) {
  if (!label) return null;
  const parts = label.mode === 'GOVERNED' ? [profile, label.action, label.target].filter(Boolean)
    : [label.mode, label.mode === 'DIRECT' ? label.scope : label.operation];
  const name = parts.join(' · ').replace(/\s+/g, ' ');
  return name.length > NAME_LIMIT ? name.slice(0, NAME_LIMIT) : name;
}

// The owner's words for `--owner` (R2a D3): one line, no control characters, and no `Osgk-` prefix, so that they cannot add a label key
// or a commit trailer. Returns null, or what is wrong.
export function ownerProblem(words) {
  const w = String(words ?? '');
  if (!w.trim()) return 'needs the owner\'s words';
  if (/[\u0000-\u001f\u007f]/.test(w)) return 'must be one line with no control characters';
  if (/^\s*Osgk-/i.test(w)) return 'must not start with "Osgk-"';
  return null;
}
