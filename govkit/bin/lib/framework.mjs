// framework.md: the owner's action framework. File loaders; the pure parse, serialize and check live in framework-core.mjs.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parse, ruleSection, recordSections, profileSections, gateSections} from './framework-core.mjs';
import {settingsInForce, entryUse} from './config.mjs';
import {describeGates} from './gates-core.mjs';
import {loadGatesConfig, readGatesConfigFromText} from './gates-config.mjs';

export const SLICES = ['gates', 'cards', 'rules', 'records', 'profiles'];
const files = (root, dir) => existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter(f => f.endsWith('.md')).sort().map(f => ({id: f.slice(0, -3), text: readFileSync(join(root, dir, f), 'utf8').replace(/\r\n/g, '\n')})) : [];
function loadGatesFor(root, repo = null) {
  if (repo) {
    try {
      const loaded = loadGatesConfig(repo, {kitRoot: root});
      return {config: loaded.config, label: `${String(loaded.ref).replace(/^refs\/heads\//, '')} (${loaded.from}, ${loaded.digest.slice(0, 19)})`};
    } catch { /* fall through */ }
  }
  const p = join(root, 'config', 'gates.yaml');
  if (!existsSync(p)) return null;
  const loaded = readGatesConfigFromText(readFileSync(p, 'utf8'), p);
  return {config: loaded.config, label: `governing-kit (${loaded.digest.slice(0, 19)})`};
}
// The project's minimums, each with what the default branch's history says about it; null when it has set none.
const withUse = (repo, {defRef, config: {ratingMinimums}}) => ratingMinimums && Object.fromEntries(Object.entries(ratingMinimums)
  .map(([factor, list]) => [factor, list.map(m => ({...m, use: entryUse(repo, defRef, {factor, ...m})}))]));
// Each slice's sections under its heading: what `govkit framework <slice>` prints, and, in order, the whole document `parse` reads.
function sliceSections(root, slice, repo) {
  const read = p => existsSync(join(root, p)) ? readFileSync(join(root, p), 'utf8') : '';
  if (slice === 'cards') return ['# Actions', ...files(root, 'cards').map(f => f.text.trim())];
  if (slice === 'rules') return ['# Rules', ...files(root, 'rules').map(ruleSection)];
  if (slice === 'records') return ['# Information', ...recordSections(read('records/README.md'))];
  if (slice === 'profiles') return ['# Profiles', ...profileSections(read('config/model-roles.yaml'))];
  const g = loadGatesFor(root, repo);
  if (!g) return [];
  const inForce = repo ? settingsInForce(repo) : null;
  return ['# Gates', ...gateSections(g.config, g.label, describeGates(g.config, inForce?.config ?? {}), inForce ? withUse(repo, inForce) : undefined)];
}
function assemble(root, {repo = null} = {}) {
  const topics = files(root, 'preamble').map(f => f.text.replace(/^(## [^\n]+)\n/, '$1\n\n**Statement:**\n').trim());
  return ['# Minimal kit', ...topics, ...['cards', 'rules', 'records', 'profiles', 'gates'].flatMap(x => sliceSections(root, x, repo))].join('\n\n') + '\n';
}
export function inspectFramework(root, {repo = null, slice = null} = {}) {
  if (!slice) return assemble(root, {repo});
  if (!SLICES.includes(slice)) throw new Error(`unknown framework slice "${slice}"; expected one of ${SLICES.join(', ')}`);
  const sections = sliceSections(root, slice, repo);
  return sections.length ? sections.join('\n\n') + '\n' : '# Gates\n\n(no gates.yaml found)\n';
}
export const load = root => parse(assemble(root));
