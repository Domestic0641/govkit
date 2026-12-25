// What a project's check covers (`check.covers`): reading the setting, and the lines that show it. Pure.
export const KINDS = {
  forbidden_dependencies: 'forbidden dependencies', import_cycles: 'import cycles', banned_patterns: 'banned patterns',
  complex_functions: 'over-complex functions', long_files: 'long files', duplicate_code: 'duplicate code',
};
export const COVERS_FORM = ['check:', '  covers:', ...Object.keys(KINDS).map(k => `    ${k}: <a list of files, or one line saying why it is not covered>`)].join('\n');
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const blank = v => v === null || (typeof v === 'string' && v.trim() === '') || (isMap(v) && !Object.keys(v).length);
const unfilled = v => /^<.*>$/.test(v.trim());

// Why one file name or reason will not do, or null.
function textProblem(v) {
  if (blank(v)) return 'has nothing after it';
  if (typeof v !== 'string') return 'is not a list of files or a reason';
  if (v.includes('\n')) return 'is more than one line';
  return unfilled(v) ? 'still holds the form to fill in' : null;
}
function valueProblem(v) {
  if (!Array.isArray(v)) return textProblem(v);
  if (!v.length) return 'is an empty list';
  const item = v.find(textProblem);
  return item === undefined ? null : `has an item that ${textProblem(item)}`;
}
// The setting as {covers, problems}: a kind holds its list of files (covered) or its reason (not covered).
export function readCovers(value) {
  if (!isMap(value)) return {covers: null, problems: ['check.covers is not a mapping of the six kinds']};
  const problems = Object.keys(value).filter(k => !Object.hasOwn(KINDS, k)).map(k => `check.covers.${k} is not a kind; the kinds are ${Object.keys(KINDS).join(', ')}`);
  for (const kind of Object.keys(KINDS)) {
    const why = Object.hasOwn(value, kind) ? valueProblem(value[kind]) : 'is left out';
    if (why) problems.push(`check.covers.${kind} ${why}`);
  }
  return {covers: problems.length ? null : value, problems};
}
export const namedFiles = covers => [...new Set(Object.values(covers ?? {}).filter(Array.isArray).flat())];
export const missingFile = file => `check.covers names \`${file}\`, which is not a file here; name a file as Git lists it`;

const filesOf = list => list.map(f => `\`${f}\``).join(', ');
const reasonOfNone = config => config.noCheck ?? 'this project names no check';
// What settings say of one kind, as the words for "was".
function saidOf(config, kind) {
  if (!config.check) return `nothing: ${reasonOfNone(config)}`;
  const value = config.check.covers?.[kind];
  if (value === undefined) return 'unknown';
  return Array.isArray(value) ? `covered by ${filesOf(value)}` : `not covered: ${value}`;
}
const was = before => ` (changed here, was: ${before}; the reviewer tests this against the check)`;
// The lines for `config` (parsed settings). `before`: the default branch's settings, given when the change edits the file.
export function coversLines(config, before) {
  const covers = config.check?.covers;
  if (!covers) {
    const line = config.check ? '- Check covers unknown: govkit.yaml has no check.covers' : `- Check covers nothing: ${reasonOfNone(config)}`;
    if (!before) return [line];
    const old = before.check?.covers ? 'the six kinds in check.covers' : saidOf(before);
    return [old === saidOf(config) ? line : line + was(old)];
  }
  return Object.entries(KINDS).map(([kind, words]) => {
    const value = covers[kind];
    const line = Array.isArray(value) ? `- Check covers ${words}: ${filesOf(value)}` : `- Check does not cover ${words}: ${value}`;
    const old = before && saidOf(before, kind);
    return old && old !== saidOf(config, kind) ? line + was(old) : line;
  });
}
