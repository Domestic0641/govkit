import { lstat, readFile, realpath } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

export async function resolveRoute(root, route) {
  const governance = await readFile(resolve(root, '.openspec-kit/GOVERNANCE.md'), 'utf8');
  const section = governance.split('#### Entry routes\n')[1];
  const table = section?.split(/^#{1,4} /mu)[0] ?? '';
  const allowed = new Set([...table.matchAll(/^\| (?:\[`([^`]+)`\]|`([^`]+)`)/gmu)].map((match) => match[1] ?? match[2]));
  if (!allowed.has(route)) throw Object.assign(new Error('route-unsupported'), { code: 'route-unsupported', fix: 'Choose a route from .openspec-kit/GOVERNANCE.md#entry-routes, then submit a fresh judgment.' });
  if (route === 'direct-work') return { route, instruction: 'Continue only the qualified direct work under its own permission and safety rules.' };
  if (typeof route !== 'string' || !/^osgk-[a-z]+(?:-[a-z]+)*$/u.test(route)) throw Object.assign(new Error('route-unsupported'), { code: 'route-unsupported' });
  const path = `.agents/skills/${route}/SKILL.md`;
  const repository = await realpath(root);
  const candidate = resolve(repository, path);
  let actual;
  try { actual = await realpath(candidate); }
  catch { throw Object.assign(new Error('route-source-invalid'), { code: 'route-source-invalid' }); }
  const rel = relative(repository, actual);
  const source = await lstat(candidate);
  if (rel === '..' || rel.startsWith('../') || source.isSymbolicLink() || !source.isFile()) throw Object.assign(new Error('route-source-invalid'), { code: 'route-source-invalid' });
  const content = await readFile(candidate, 'utf8');
  if (!content.startsWith(`---\nname: ${route}\n`)) throw Object.assign(new Error('route-source-invalid'), { code: 'route-source-invalid' });
  return { route, path, instruction: `Read \`${path}\` and enter its applicable admission path. Use the newest human message and the confirmed frame. This route neither admits the action nor enlarges authority.` };
}
