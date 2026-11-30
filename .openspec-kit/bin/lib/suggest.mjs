// "Did you mean" for an unknown command or option (R2b design D2.1). Node built-ins only.
const distance = (a, b) => {
  const d = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
// The known word nearest to `word`, within edit distance 2 and alone at that distance; null otherwise.
export function nearest(word, known) {
  let best = null, at = 3, tie = false;
  for (const k of new Set(known)) {
    const n = distance(String(word), k);
    if (n === 0) return null;
    if (n < at) { best = k; at = n; tie = false; } else if (n === at) tie = true;
  }
  return best && !tie ? best : null;
}
// The options a usage text names (`--name`).
export const optionsIn = usage => [...new Set(String(usage).match(/--[a-z][a-z0-9-]*/g) ?? [])];
// " (did you mean <x>?)", or '' when no known word is near. `known` is a list, or a usage text whose options are the list.
export function didYouMean(word, known) {
  const n = nearest(word, Array.isArray(known) ? known : optionsIn(known));
  return n ? ` (did you mean ${n}?)` : '';
}

// R2b D2.7: the exact call to run instead, with the dropped options removed. `flags` in the order given; a `true` value is a
// switch. A value is quoted for the shell when it holds anything but plain characters.
const q = v => /^[A-Za-z0-9_./:@,+=-]+$/.test(v) ? v : `'${String(v).replace(/'/g, `'\\''`)}'`;
export function exactCall(prefix, flags, drop = [], positional = []) {
  return [prefix, ...positional.map(q), ...Object.entries(flags).filter(([k]) => !drop.includes(k)).flatMap(([k, v]) => v === true ? [`--${k}`] : [`--${k}`, q(v)])].join(' ');
}
