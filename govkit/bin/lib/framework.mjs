// framework.md: the owner's action framework. File loaders; the pure parse, serialize and check live in framework-core.mjs.
// The minimal kit keeps the framework as files. `assemble` reads them and builds the one document `parse` reads.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parse, ruleSection, recordSections, profileSections, gateSections} from './framework-core.mjs';
import {readDefaultConfig} from './config.mjs';
import {describeGates} from './gates-core.mjs';
import {loadGatesConfig, readGatesConfigFromText} from './gates-config.mjs';
export * from './framework-core.mjs';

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
export function assemble(root, {repo = null} = {}) {
  const topics = files(root, 'preamble').map(f => f.text.replace(/^(## [^\n]+)\n/, '$1\n\n**Statement:**\n').trim());
  const read = p => existsSync(join(root, p)) ? readFileSync(join(root, p), 'utf8') : '';
  const g = loadGatesFor(root, repo);
  const descriptor = g && describeGates(g.config, repo ? readDefaultConfig(repo) : {});
  return ['# Minimal kit', ...topics, '# Actions', ...files(root, 'cards').map(f => f.text.trim()), '# Rules', ...files(root, 'rules').map(ruleSection),
    '# Information', ...recordSections(read('records/README.md')), '# Profiles', ...profileSections(read('config/model-roles.yaml')),
    ...(g ? ['# Gates', ...gateSections(g.config, g.label, descriptor)] : [])].join('\n\n') + '\n';
}
export function inspectFramework(root, {repo = null, slice = null} = {}) {
  if (!slice) return assemble(root, {repo});
  const read = p => existsSync(join(root, p)) ? readFileSync(join(root, p), 'utf8') : '';
  if (slice === 'gates') { const g = loadGatesFor(root, repo); return g ? ['# Gates', ...gateSections(g.config, g.label, describeGates(g.config, repo ? readDefaultConfig(repo) : {}))].join('\n\n') + '\n' : '# Gates\n\n(no gates.yaml found)\n'; }
  if (slice === 'cards') return ['# Actions', ...files(root, 'cards').map(f => f.text.trim())].join('\n\n') + '\n';
  if (slice === 'rules') return ['# Rules', ...files(root, 'rules').map(ruleSection)].join('\n\n') + '\n';
  if (slice === 'records') return ['# Information', ...recordSections(read('records/README.md'))].join('\n\n') + '\n';
  if (slice === 'profiles') return ['# Profiles', ...profileSections(read('config/model-roles.yaml'))].join('\n\n') + '\n';
  throw new Error(`unknown framework slice "${slice}"; expected one of ${SLICES.join(', ')}`);
}
export const load = root => parse(assemble(root));
export const exists = root => existsSync(join(root, 'cards'));
