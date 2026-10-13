import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const repositoryPattern = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u;
const shaPattern = /^[a-f0-9]{40}$/u;
const limits = Object.freeze({pages: 20, requests: 256, milliseconds: 60000, responseBytes: 8 * 1024 * 1024, evidenceBytes: 8 * 1024 * 1024});
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const problem = code => Object.assign(new Error(code), {code});
function validRepository(value) {
  return typeof value === 'string' && repositoryPattern.test(value) && value.split('/').every(part => !['.', '..'].includes(part));
}

// Read only through the caller's normal gh authentication; never retain stderr,
// credentials or arbitrary upstream exceptions in an observation.
export function createCreationApiReader({cwd = process.cwd(), spawn = spawnSync} = {}) {
  return async (endpoint, {timeout, maxBuffer}) => {
    const result = spawn('gh', ['api', '--hostname', 'github.com', '--method', 'GET', '-H', 'Accept: application/vnd.github+json', '-H', 'X-GitHub-Api-Version: 2022-11-28', endpoint], {cwd, encoding: 'utf8', timeout, maxBuffer});
    if (result.error) throw problem(result.error.code === 'ETIMEDOUT' ? 'api-time-limit' : result.error.code === 'ENOBUFS' ? 'api-response-limit' : 'api-unavailable');
    if (result.status !== 0) {
      const status = /HTTP\s+(\d{3})/u.exec(result.stderr ?? '')?.[1];
      throw problem(status === '403' || status === '429' ? 'api-access-or-rate-limit' : status === '404' ? 'necessary-source-inaccessible' : 'api-request-failed');
    }
    try { return JSON.parse(result.stdout); } catch { throw problem('api-invalid-json'); }
  };
}

export async function inspectTargetCreation({repository, kind, identity, request = createCreationApiReader(), previous = null, now = Date.now}) {
  if (!validRepository(repository) || !['change', 'improvement', 'roadmap'].includes(kind) || typeof identity !== 'string' || !/^[a-z0-9][a-z0-9-]*$/u.test(identity)) throw problem('creation-input-invalid');
  const started = now();
  const result = {schema: 'osgk-target-creation-check/v1', repository, kind, identity, startedAt: new Date(started).toISOString(), completedAt: null,
    status: 'incomplete', coverage: {complete: false, requests: 0, limits}, binding: null, bindingDigest: null, sources: [], collisions: [], diagnostic: null,
    permission: 'Evidence only; creation still requires owner authority and receiving-workflow admission.',
    limitation: 'Default, live branches and open unmerged PR heads only. No atomic reservation, closed-PR search, fetch, ref or checkout effect.'};
  const get = async endpoint => {
    if (++result.coverage.requests > limits.requests) throw problem('api-request-limit');
    const remaining = limits.milliseconds - (now() - started);
    if (remaining <= 0) throw problem('api-time-limit');
    const body = await request(endpoint, {timeout: remaining, maxBuffer: limits.responseBytes});
    if (now() - started > limits.milliseconds) throw problem('api-time-limit');
    if (Buffer.byteLength(JSON.stringify(body) ?? '') > limits.responseBytes) throw problem('api-response-limit');
    return body;
  };
  const pages = async endpoint => {
    const rows = []; let bytes = 0;
    for (let page = 1; page <= limits.pages; page++) {
      const batch = await get(`${endpoint}${endpoint.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
      if (!Array.isArray(batch) || batch.length > 100) throw problem('api-invalid-page');
      bytes += Buffer.byteLength(JSON.stringify(batch));
      if (bytes > limits.evidenceBytes) throw problem('api-membership-limit');
      rows.push(...batch);
      if (batch.length < 100) return rows;
    }
    throw problem('api-page-limit');
  };
  const membership = async () => {
    const meta = await get(`/repos/${repository}`);
    if (meta?.full_name?.toLowerCase() !== repository.toLowerCase() || !Number.isSafeInteger(meta?.id) || typeof meta?.default_branch !== 'string' || !meta.default_branch) throw problem('repository-identity-unverified');
    const branches = (await pages(`/repos/${repository}/branches`)).map(row => {
      if (typeof row?.name !== 'string' || !row.name || !shaPattern.test(row?.commit?.sha)) throw problem('branch-binding-unverified');
      return {name: row.name, sha: row.commit.sha};
    }).sort((a, b) => a.name.localeCompare(b.name));
    if (new Set(branches.map(row => row.name)).size !== branches.length || !branches.some(row => row.name === meta.default_branch)) throw problem('branch-coverage-unverified');
    const pulls = (await pages(`/repos/${repository}/pulls?state=open`)).map(row => {
      if (!Number.isSafeInteger(row?.number) || row.number < 1 || row.state !== 'open' || row.merged_at !== null || typeof row.draft !== 'boolean'
        || !shaPattern.test(row?.head?.sha) || typeof row?.head?.ref !== 'string' || !validRepository(row?.head?.repo?.full_name)
        || row?.base?.repo?.full_name?.toLowerCase() !== repository.toLowerCase()) throw problem('pr-binding-unverified');
      return {number: row.number, state: row.state, draft: row.draft, merged: false, repository: row.head.repo.full_name, ref: row.head.ref, sha: row.head.sha};
    }).sort((a, b) => a.number - b.number);
    if (new Set(pulls.map(row => row.number)).size !== pulls.length) throw problem('pr-coverage-unverified');
    return {repository: meta.full_name, repositoryId: meta.id, defaultBranch: meta.default_branch, branches, pulls};
  };
  try {
    const binding = await membership();
    result.binding = binding;
    result.bindingDigest = digest(binding);
    let evidenceBytes = Buffer.byteLength(JSON.stringify(result)) + 1024;
    const retain = (rows, value) => {
      evidenceBytes += Buffer.byteLength(JSON.stringify(value)) + 1;
      if (evidenceBytes > limits.evidenceBytes) throw problem('creation-evidence-limit');
      rows.push(value);
    };
    if (evidenceBytes > limits.evidenceBytes) throw problem('creation-evidence-limit');
    const commits = new Map(), trees = new Map();
    const heads = [...binding.branches.map(row => ({type: row.name === binding.defaultBranch ? 'default' : 'branch', name: row.name, repository, sha: row.sha})),
      ...binding.pulls.map(row => ({type: 'pull-request', number: row.number, draft: row.draft, name: row.ref, repository: row.repository, sha: row.sha}))];
    const directories = kind === 'change' ? ['openspec/changes', 'openspec/changes/archive'] : kind === 'roadmap' ? ['roadmaps', 'roadmaps/archive'] : ['improvements/bugs', 'improvements/features', 'improvements/archive'];
    const marker = kind === 'change' ? '.openspec.yaml' : kind === 'roadmap' ? 'roadmap.md' : 'improvement.md';
    for (const head of heads) {
      if (now() - started > limits.milliseconds) throw problem('api-time-limit');
      const commitKey = head.sha;
      if (!commits.has(commitKey)) {
        const commit = await get(`/repos/${head.repository}/git/commits/${head.sha}`);
        if (commit?.sha !== head.sha || !shaPattern.test(commit?.tree?.sha)) throw problem('commit-binding-unverified');
        commits.set(commitKey, commit.tree.sha);
      }
      const treeSha = commits.get(commitKey), treeKey = treeSha;
      if (!trees.has(treeKey)) {
        const tree = await get(`/repos/${head.repository}/git/trees/${treeSha}?recursive=1`);
        if (tree?.sha !== treeSha || tree.truncated !== false || !Array.isArray(tree.tree)) throw problem(tree?.truncated === true ? 'tree-truncated' : 'tree-coverage-unverified');
        if (tree.tree.some(row => typeof row?.path !== 'string' || !shaPattern.test(row?.sha) || !['blob','tree','commit'].includes(row.type))) throw problem('tree-entry-unverified');
        trees.set(treeKey, tree.tree);
      }
      retain(result.sources, {...head, tree: treeSha, coverage: 'complete'});
      if (head.name === `${kind}/${identity}`) retain(result.collisions, {...head, match: 'canonical-branch-identity'});
      for (const row of trees.get(treeKey)) {
        for (const directory of directories) {
          const prefix = directory + '/';
          if (!row.path.startsWith(prefix)) continue;
          const parts = row.path.slice(prefix.length).split('/');
          const archived = directory.endsWith('/archive');
          const slug = archived ? parts[0].replace(/^\d{4}-\d{2}-\d{2}-/u, '') : parts[0];
          if (parts.length === 2 && parts[1] === marker && slug === identity) {
            if (row.type !== 'blob' || row.mode !== '100644' && row.mode !== '100755') throw problem('target-marker-unverified');
            retain(result.collisions, {...head, match: archived ? 'archived-marker' : 'active-marker', path: row.path, blob: row.sha});
          }
        }
      }
    }
    // Close the collection window with an independent membership/head read.
    // This detects observed drift, not a lock or atomic uniqueness guarantee.
    if (digest(await membership()) !== result.bindingDigest) throw problem('membership-changed-during-scan');
    result.coverage.complete = true;
    result.status = result.collisions.length ? 'collision' : 'clear';
    if (previous !== null) {
      if (previous.schema !== result.schema || previous.repository?.toLowerCase() !== repository.toLowerCase() || previous.kind !== kind || previous.identity !== identity
        || previous.status !== 'clear' || previous.coverage?.complete !== true || !previous.binding || previous.bindingDigest !== digest(previous.binding)) throw problem('previous-evidence-inapplicable');
      if (previous.bindingDigest !== result.bindingDigest) {
        result.status = 'changed';
        result.diagnostic = 'Previous clearance invalidated by changed repository/default/branch/PR membership or revisions; inspect this new observation before any creation effect.';
      }
    }
  } catch (error) {
    result.status = 'incomplete';
    result.coverage.complete = false;
    const known = new Set(['api-time-limit','api-membership-limit','creation-evidence-limit','api-response-limit','api-unavailable','api-access-or-rate-limit','necessary-source-inaccessible','api-request-failed','api-invalid-json','api-request-limit','api-invalid-page','api-page-limit','repository-identity-unverified','branch-binding-unverified','branch-coverage-unverified','pr-binding-unverified','pr-coverage-unverified','commit-binding-unverified','tree-truncated','tree-coverage-unverified','tree-entry-unverified','target-marker-unverified','membership-changed-during-scan','previous-evidence-inapplicable']);
    result.diagnostic = known.has(error.code) ? error.code : 'creation-observation-unavailable';
  }
  result.completedAt = new Date(now()).toISOString();
  return result;
}

export function renderCreationCheck(result) {
  const outcome = result.status === 'clear' ? 'No exact duplicate demonstrated within the complete inspected scope.' : result.status === 'collision' ? 'Exact duplicate found; stop new-target creation and resolve reuse or disposition with the owner.' : result.status === 'changed' ? 'Earlier clearance is no longer applicable; stop dependent creation and assess the new observation.' : 'Coverage is incomplete; stop new-target creation. Existing qualified work may continue offline.';
  return `${outcome}\n${result.diagnostic ? result.diagnostic + '\n' : ''}${result.permission}\n${result.limitation}\n\n${JSON.stringify(result, null, 2)}\n`;
}
