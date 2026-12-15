// framework.md: the owner's action framework. File loaders; the pure parse, serialize and check live in framework-core.mjs.
// The minimal kit keeps the framework as files. `assemble` reads them and builds the one document `parse` reads.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parse, ruleSection, recordSections, profileSections} from './framework-core.mjs';
export * from './framework-core.mjs';

const files = (root, dir) => existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter(f => f.endsWith('.md')).sort().map(f => ({id: f.slice(0, -3), text: readFileSync(join(root, dir, f), 'utf8').replace(/\r\n/g, '\n')})) : [];
export function assemble(root) {
  const topics = files(root, 'preamble').map(f => f.text.replace(/^(## [^\n]+)\n/, '$1\n\n**Statement:**\n').trim());
  const read = p => existsSync(join(root, p)) ? readFileSync(join(root, p), 'utf8') : '';
  return ['# Minimal kit', ...topics, '# Actions', ...files(root, 'cards').map(f => f.text.trim()), '# Rules', ...files(root, 'rules').map(ruleSection),
    '# Information', ...recordSections(read('records/README.md')), '# Profiles', ...profileSections(read('config/model-roles.yaml'))].join('\n\n') + '\n';
}
export const load = root => parse(assemble(root));
export const exists = root => existsSync(join(root, 'cards'));
