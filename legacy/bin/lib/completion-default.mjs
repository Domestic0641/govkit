// The completion default (K2 design D4, D4a, D4b). Its own module so that integrate-paths.mjs, complete-route.mjs and action.mjs
// share it without an import cycle between project.mjs and publish.mjs.
import {revParse} from './git-store.mjs';
import {qualifiedDefault} from './project.mjs';
import {notGitHub} from './publish.mjs';

// K2 D4/D4a/D4b (owner's answer "A", 2026-11-26): with a not-GitHub origin the completion steps and the archived route take the
// local default throughout, as the granted merge does; a GitHub origin keeps the qualified default (origin/HEAD).
export function completionDefault(repo) {
  const def = qualifiedDefault(repo);
  if (!def.ref.startsWith('refs/remotes/') || !notGitHub(repo, 'origin')) return def;   // D1's full test (2b.5 Finding 5)
  const ref = def.ref.replace(/^refs\/remotes\/[^/]+\//, 'refs/heads/');
  return revParse(repo, ref) ? {ref, how: 'local default (not-GitHub origin)', note: null} : def;
}
