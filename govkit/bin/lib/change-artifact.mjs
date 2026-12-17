import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {changeFile, planFile} from './paths.mjs';
import {parseChangeSections} from './section-hash.mjs';

const CHANGE_DRAFT = 'change.md';
const LEGACY_DRAFT = 'plan.md';

export const isPlanDraftFile = file => file === CHANGE_DRAFT || file === LEGACY_DRAFT;
export const draftFileFor = text => (isChangeFormat(text) ? CHANGE_DRAFT : LEGACY_DRAFT);
export const artifactPathFor = (name, {isChange = true} = {}) => (isChange ? changeFile(name) : planFile(name));
export const meaningKeyFor = (name, {isChange = true} = {}) => `${artifactPathFor(name, {isChange})} (Meaning)`;
export const ratingsKeyFor = name => `${planFile(name)} (ratings)`;
export const legacyWholeKeyFor = name => `${planFile(name)} (whole)`;

export function resolveDraftIn(dir, name = '') {
  const c = join(dir, CHANGE_DRAFT), p = join(dir, LEGACY_DRAFT), hasC = existsSync(c), hasP = existsSync(p);
  if (hasC && hasP) throw new Error(`both change and legacy artifacts exist in ${dir}${name ? ` for ${name}` : ''}`);
  if (hasC) return {path: c, rel: CHANGE_DRAFT, text: readFileSync(c, 'utf8')};
  if (hasP) return {path: p, rel: LEGACY_DRAFT, text: readFileSync(p, 'utf8')};
  return null;
}

export const resolveWorktreePath = (repo, name) =>
  resolveArtifactAt((_r, p) => (existsSync(join(repo, p)) ? '' : null), 'worktree', name)?.path ?? null;

export function resolveArtifactAt(readAtFn, ref, name) {
  const change = changeFile(name), legacy = planFile(name);
  const text = readAtFn(ref, change), old = readAtFn(ref, legacy);
  if (text !== null && old !== null) throw new Error(`both change and legacy artifacts exist at ${ref} for ${name}`);
  if (text !== null) return {path: change, text};
  return old === null ? null : {path: legacy, text: old};
}

export function assembleChange({intent, plan, delivery}) {
  if (intent == null || (delivery != null && plan == null)) throw new Error('change sections must be assembled in order');
  return [['Intent', intent], ['Plan', plan], ['Delivery', delivery]]
    .filter(([, value]) => value != null)
    .map(([heading, value]) => `# ${heading}\n\n${String(value).trim()}\n`)
    .join('\n');
}

export const isChangeFormat = text => /^ {0,3}# Intent(?:[ \t]+#*[ \t]*)?$/m.test(String(text ?? ''));

// Only named owner-facing plan sections belong in the projection. Unknown sections
// stay out, so later implementation details cannot silently enter the approval.
const OWNER_SECTIONS = new Set(['Executive summary', 'Actions that need a yes', 'What changes where', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'How each scenario is shown', 'Not included']);
export function aboveTheLineOf(text) {
  const sections = parseChangeSections(text);
  const lines = sections.plan.meaning.split('\n'), out = [];
  let include = false, fence = null;
  for (const line of lines) {
    if (fence) {
      const close = /^ {0,3}(`+|~+)[ \t]*$/.exec(line);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
    } else {
      const open = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      if (open && (open[1][0] !== '`' || !open[2].includes('`'))) fence = open[1];
      else {
        const heading = /^ {0,3}##[ \t]+(.+?)[ \t]*#*[ \t]*$/.exec(line);
        if (heading) include = OWNER_SECTIONS.has(heading[1].trim());
      }
    }
    if (include) out.push(line);
  }
  const plan = out.join('\n').trim();
  return [sections.intent.trimEnd(), ...(plan ? ['# Plan\n\n' + plan] : [])].join('\n\n') + '\n';
}
