import { lstat, readFile, realpath } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

export async function resolveRoute(root, route) {
  const governance = await readFile(resolve(root, '.openspec-kit/standards/governed-routing.md'), 'utf8');
  const section = governance.split('##### Entry routes\n')[1];
  const table = section?.split(/^#{1,5} /mu)[0] ?? '';
  const selected = [...table.matchAll(/^\| ([^|]+) \| [^|]+ \| \[`([^`]+)`\]\(([^)]+)\) \|$/gmu)].find(match => match[2] === route);
  if (!selected) throw Object.assign(new Error('route-unsupported'), { code: 'route-unsupported', fix: 'Choose a route from .openspec-kit/standards/governed-routing.md#entry-routes, then follow fresh confirmation.' });
  if (typeof route !== 'string' || !/^osgk-[a-z]+(?:-[a-z]+)*$/u.test(route)) throw Object.assign(new Error('route-unsupported'), { code: 'route-unsupported' });
  const path = `.agents/skills/${route}/SKILL.md`;
  if (selected[3] !== `../../${path}`) throw Object.assign(new Error('route-source-invalid'), { code: 'route-source-invalid' });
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
  const displayName = route.slice('osgk-'.length).split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
  return {
    route, path, displayName, purpose: selected[1].trim(),
    instruction: `Read \`${path}\` now and follow its admission checks using the current user request, confirmed target and authorized entry.`,
  };
}
