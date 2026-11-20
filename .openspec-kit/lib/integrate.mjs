import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, writeFileSync, chmodSync, existsSync, realpathSync, unlinkSync, rmdirSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {inspectGitHubRepositoryPolicy, createGhApiReader} from './github-repository-policy.mjs';
import {resolve, posix, join} from 'node:path';
import {validateEligiblePrefix} from './branch-cleanup.mjs';

export const INTEGRATE_SCHEMA = 'osgk-integrate/v1';
export const INTEGRATE_HELP = `Usage: ./osgk integrate --branch <name> --tip <H> --base <B> --expected-default <T> --path <file> [--path <file> ...] [--target <repository>] [--release-file <file> --operation-id <id>] [--eligible-prefix <prefix/> ...] [--json]
Integrate an approved exact tip; calling workflows must qualify authority first.
Paths are literal repository-relative files, including both sides of renames.
Completion obtains its checked lineage paths from ./osgk integrate-paths; other callers retain their independent approved scope.
Example: ./osgk integrate --branch improvement/example --tip <H> --base <B> --expected-default <T> --path improvements/example/improvement.md --json
--eligible-prefix (repeatable) is passed only to the post-publication branch cleanup; it changes no integration check.
Stops retain recovery state; never force, retry blindly or fall back to a PR.
`;
export const INTEGRATE_PATHS_HELP = `Usage: ./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json
Report the paths integration checks, using exact commit IDs. Read-only: no fetch, write or publication.
Any stopped result prevents integration; qualify authority and the lineage before using the reported paths.
`;
function validateIntegrationPath(value) {
  if (value.startsWith('-') || value.includes('\\') || /[\x00-\x1f*?]/u.test(value) || value.startsWith('/') || /^[A-Za-z]:/u.test(value) || value.split('/').some(p => !p || p === '.' || p === '..') || posix.normalize(value) !== value) throw Error('unsafe integration path');
}
export function integrationPaths(args, root) {
  const result = {schema: 'osgk-integrate-paths/v1', status: 'stopped', paths: [], reason: null};
  try {
    const options = {}, seen = new Set();
    for (let i = 0; i < args.length; i++) {
      const key = args[i];
      if (!['--tip','--base','--expected-default','--json'].includes(key) || seen.has(key)) throw Error('unknown or duplicate path-report option');
      seen.add(key);
      if (key === '--json') continue;
      const value = args[++i];
      if (!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u.test(value ?? '')) throw Error(`exact ${key.slice(2)} commit required`);
      options[key] = value;
    }
    for (const key of ['--tip','--base','--expected-default']) {
      if (!options[key]) throw Error(`exact ${key.slice(2)} commit required`);
      if (output(root, ['rev-parse','--verify',`${options[key]}^{commit}`]) !== options[key]) throw Error('exact commit required');
    }
    if (!ancestor(root, options['--base'], options['--tip'])) throw Error('reviewed base is not an ancestor');
    const paths = checkedTopicPaths(root, options['--base'], options['--tip'], options['--expected-default']);
    for (const path of paths) validateIntegrationPath(path);
    Object.assign(result, {status: 'ok', paths});
  } catch (error) { result.reason = error.message; }
  return result;
}
export function parseIntegrationArgs(args, root) {
  const options = {target: resolve(root), paths: []}, seen = new Set();
  for (let i = 0; i < args.length; i++) {
    const key = args[i];
    if (!['--branch','--tip','--base','--expected-default','--path','--target','--release-file','--operation-id','--eligible-prefix','--json'].includes(key)) throw Error('unknown integration option');
    if (seen.has(key) && key !== '--path' && key !== '--eligible-prefix') throw Error('duplicate integration option');
    seen.add(key);
    if (key === '--json') continue;
    const value = args[++i];
    if (!value || value.startsWith('-')) throw Error('missing or option-like integration value');
    if (key === '--path') {
      validateIntegrationPath(value);
      options.paths.push(value);
    } else if (key === '--eligible-prefix') {
      const prefix = validateEligiblePrefix(value);
      if (!(options.eligiblePrefixes ??= []).includes(prefix)) options.eligiblePrefixes.push(prefix);
    } else options[key.slice(2).replace(/-([a-z])/gu, (_, c) => c.toUpperCase())] = value;
  }
  for (const key of ['tip','base','expectedDefault']) if (!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u.test(options[key] ?? '')) throw Error(`exact ${key} commit required`);
  const branch = options.branch;
  if (!branch || branch.startsWith('-') || branch.startsWith('/') || branch.endsWith('/') || branch.endsWith('.') || branch.includes('..') || branch.includes('@{') || /[\x00-\x20~^:?*\[\]\\]/u.test(branch) || branch.split('/').some(p => !p || p.startsWith('.') || p.endsWith('.lock'))) throw Error('unsafe source branch');
  if (!options.paths.length || new Set(options.paths).size !== options.paths.length) throw Error('unique approved paths required');
  options.target = resolve(options.target);
  return options;
}
export function integrationResult(options = {}, reason = null) {
  return {schema: INTEGRATE_SCHEMA, status: 'stopped', repository: options.target ?? null,
    remote: null, defaultBranch: null, sourceBranch: options.branch ?? null,
    base: options.base ?? null, approvedTip: options.tip ?? null,
    expectedDefaultTip: options.expectedDefault ?? null, observedDefaultTip: null,
    targetTip: null, mergeTip: null, changedPaths: [], publication: 'not-attempted',
    cleanup: null, reason, recoverableWorktree: null};
}
export function git(root, args, {allowFailure = false, input} = {}) {
  const result = spawnSync('git', ['--no-optional-locks', '-C', root, ...args], {encoding: 'utf8', input, maxBuffer: 16 * 1024 * 1024});
  if (!allowFailure && (result.error || result.status !== 0)) throw Error(`git ${args[0]} failed (status ${result.status ?? 'unavailable'})`);
  return result;
}
function output(root, args) { return git(root, args).stdout.trim(); }
export function remoteTip(root, remote, ref) {
  const lines = output(root, ['ls-remote','--refs',remote,ref]).split('\n').filter(Boolean);
  if (lines.length > 1 || (lines.length && lines[0].split('\t')[1] !== ref)) throw Error('ambiguous remote ref');
  return lines[0]?.split('\t')[0] ?? null;
}
export function resolveIntegrationTopology(root) {
  root = realpathSync(output(root, ['rev-parse','--show-toplevel']));
  const remotes = output(root,['remote']).split('\n').filter(Boolean);
  if (remotes.length !== 1) throw Error('one unambiguous remote required');
  const remote = remotes[0];
  const fetch = output(root,['remote','get-url','--all',remote]);
  const push = output(root,['remote','get-url','--push','--all',remote]);
  if (!fetch || fetch !== push || fetch.includes('\n')) throw Error('fetch/push remote identity mismatch');
  const symbolic = output(root,['ls-remote','--symref',remote,'HEAD']);
  const match = symbolic.match(/^ref: refs\/heads\/([^\n\t]+)\tHEAD$/mu);
  if (!match) throw Error('remote symbolic default unavailable');
  const defaultBranch = match[1];
  if (git(root,['check-ref-format',`refs/heads/${defaultBranch}`],{allowFailure:true}).status !== 0) throw Error('invalid default branch');
  return {root, remote, url: fetch, defaultBranch, ref: `refs/heads/${defaultBranch}`};
}
export function fetchDefault(topology) {
  const {root, remote, ref} = topology;
  const tip = remoteTip(root,remote,ref);
  if (!tip) throw Error('default tip unavailable');
  git(root,['fetch','--no-tags',remote,ref]);
  if (output(root,['rev-parse','FETCH_HEAD']) !== tip || remoteTip(root,remote,ref) !== tip) throw Error('default moved during fetch');
  return tip;
}
export function guardedPush(root, remote, {localRef, localTip, remoteRef, oldTip}) {
  const hooks = mkdtempSync(join(tmpdir(),'osgk-push-'));
  const verifier = join(hooks,'verify.cjs');
  writeFileSync(verifier, `const fs=require('node:fs'); const rows=fs.readFileSync(0,'utf8').trim().split('\\n'); const p=rows[0]?.split(' '); process.exit(rows.length===1 && p?.length===4 && p[0]===${JSON.stringify(localRef)} && p[1]===${JSON.stringify(localTip)} && p[2]===${JSON.stringify(remoteRef)} && p[3]===${JSON.stringify(oldTip)} ? 0 : 1);\n`);
  // A command-local hook binds Git's advertised old OID, not an earlier read.
  writeFileSync(join(hooks,'pre-push'), `#!/bin/sh\nexec node '${verifier.replaceAll("'", "'\\''")}'\n`);
  chmodSync(join(hooks,'pre-push'),0o700);
  const result = git(root,['-c',`core.hooksPath=${hooks}`,'push','--porcelain',remote,`${localRef==='(delete)'?'':localRef}:${remoteRef}`],{allowFailure:true});
  // Only known command-owned files are removed; no recursive cleanup.
  unlinkSync(join(hooks,'pre-push')); unlinkSync(verifier); rmdirSync(hooks);
  return result;
}
function ancestor(root, older, newer) { return git(root,['merge-base','--is-ancestor',older,newer],{allowFailure:true}).status === 0; }
function changed(root, base, tip) { return git(root,['diff','--no-renames','--name-only','-z',base,tip,'--']).stdout.split('\0').filter(Boolean); }
function verifyScope(root, base, tip, paths) {
  const observed=changed(root,base,tip);
  if(observed.some(path=>!paths.includes(path)))throw Error('changes exceed approved paths');
  return observed.sort();
}
export function checkedTopicPaths(root,base,tip,target){
  const bases=output(root,['merge-base','--all',tip,target]).split('\n').filter(Boolean);
  if(bases.length!==1)throw Error('ambiguous source/default merge base');
  const paths = new Set(changed(root,bases[0],tip));
  const commits=output(root,['rev-list',tip,`^${base}`,`^${target}`]).split('\n').filter(Boolean);
  for(const commit of commits){
    const parents=output(root,['show','-s','--format=%P',commit]).split(' ').filter(Boolean);
    if(parents.length>2)throw Error('unsupported octopus topic ancestry');
    const defaultParents=parents.filter(parent=>ancestor(root,parent,target));
    let parent=defaultParents[0]??parents[0];
    if(defaultParents.length===2){
      if(ancestor(root,defaultParents[0],defaultParents[1]))parent=defaultParents[1];
      else if(!ancestor(root,defaultParents[1],defaultParents[0]))throw Error('ambiguous qualified default parents');
    }
    if(!parent)throw Error('topic ancestry lacks reviewed parent');
    for (const path of changed(root,parent,commit)) paths.add(path);
  }
  return [...paths].sort();
}
function verifyTopicHistory(root,base,tip,target,paths){
  if (checkedTopicPaths(root,base,tip,target).some(path=>!paths.includes(path))) throw Error('changes exceed approved paths');
}
async function policy(topology) {
  const match = topology.url.match(/^(?:https:\/\/github\.com\/|git@github\.com:)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?$/u);
  if (!match) throw Error('GitHub policy repository identity unavailable');
  const report = await inspectGitHubRepositoryPolicy({repository:match[1],branch:topology.defaultBranch,request:createGhApiReader({cwd:topology.root})});
  if (report.route !== 'direct-eligible') throw Error(`policy ${report.route}: ${report.problems.join('; ')}`);
}
function callerSnapshot(root){
  const index=resolve(root,output(root,['rev-parse','--git-path','index']));
  return JSON.stringify({head:output(root,['rev-parse','HEAD']),branch:git(root,['symbolic-ref','--quiet','HEAD'],{allowFailure:true}).stdout,
    index:existsSync(index)?createHash('sha256').update(readFileSync(index)).digest('hex'):null,
    staged:git(root,['diff','--cached','--binary','--no-ext-diff']).stdout,
    working:git(root,['diff','--binary','--no-ext-diff']).stdout,
    status:git(root,['status','--porcelain=v1','-z','--untracked-files=all']).stdout});
}
export async function integrate(options) {
  const result = integrationResult(options);
  let topology,snapshot;
  try {
    topology = resolveIntegrationTopology(options.target);
    const {root,remote,defaultBranch,ref} = topology;
    snapshot=callerSnapshot(root);
    Object.assign(result,{repository:root,remote,defaultBranch});
    const T = fetchDefault(topology);
    Object.assign(result,{observedDefaultTip:T,targetTip:T});
    if (T !== options.expectedDefault) throw Error('default differs from caller-qualified expected tip');
    const verifySource = () => {
      if (output(root,['rev-parse',`refs/heads/${options.branch}`]) !== options.tip) throw Error('source tip moved');
      if (!ancestor(root,options.base,options.tip)) throw Error('reviewed base is not an ancestor');
      verifyTopicHistory(root,options.base,options.tip,T,options.paths);
    };
    verifySource();
    for (const marker of ['MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply']) {
      if (existsSync(resolve(root,output(root,['rev-parse','--git-path',marker])))) throw Error('active Git operation');
    }
    await policy(topology);
    if (ancestor(root,options.tip,T)) { result.status='already-integrated'; result.publication='verified'; result.reason='approved tip contained in verified default';
      const {cleanupBranches}=await import('./branch-cleanup.mjs');
      result.cleanup=await cleanupBranches({target:root,branch:options.branch,release:options.release,releaseFile:options.releaseFile,operationId:options.operationId,eligiblePrefixes:options.eligiblePrefixes,protectedPaths:[root]});
      if(['stopped','partial'].includes(result.cleanup.status))result.status='partial';
      if(callerSnapshot(root)!==snapshot)throw Error('caller state changed; publication retained without rollback');
      return result; }
    const temporary = mkdtempSync(join(tmpdir(),'osgk-integrate-'));
    const worktree = join(temporary,'worktree');
    try { git(root,['worktree','add','--detach',worktree,T]); }
    catch (error) { try { rmdirSync(temporary); } catch { /* best effort: keep the original stop reason */ } throw error; }
    result.recoverableWorktree=worktree;
    git(worktree,['-c','core.hooksPath=/dev/null','-c','user.name=OpenSpec Governance Kit','-c','user.email=osgk@users.noreply.github.com','merge','--no-ff','--no-edit',options.tip]);
    const M = output(worktree,['rev-parse','HEAD']);
    result.mergeTip=M;
    if (output(root,['show','-s','--format=%P',M]) !== `${T} ${options.tip}`) throw Error('unexpected merge parents');
    result.changedPaths=verifyScope(root,T,M,options.paths);
    verifySource(); await policy(topology);
    if (remoteTip(root,remote,ref) !== T) throw Error('default moved before publication');
    result.publication='uncertain';
    const push = guardedPush(worktree,remote,{localRef:M,localTip:M,remoteRef:ref,oldTip:T});
    if (remoteTip(root,remote,ref) !== M) throw Error(push.status === 0 ? 'publication read-back mismatch' : 'push failed; publication not verified');
    git(root,['fetch','--no-tags',remote,ref]);
    if (output(root,['rev-parse','FETCH_HEAD']) !== M || output(root,['show','-s','--format=%P',M]) !== `${T} ${options.tip}`) throw Error('published merge verification failed');
    result.publication='verified'; result.status='integrated'; result.reason='merge independently verified';
    const {cleanupBranches}=await import('./branch-cleanup.mjs');
    result.cleanup=await cleanupBranches({target:worktree,branch:options.branch,release:options.release,releaseFile:options.releaseFile,operationId:options.operationId,assessmentRepository:root,eligiblePrefixes:options.eligiblePrefixes,protectedPaths:[root]});
    if(['stopped','partial'].includes(result.cleanup.status)){result.status='partial';result.reason='publication verified; cleanup incomplete';}
    git(root,['worktree','remove',worktree]); rmdirSync(temporary); result.recoverableWorktree=null;
    if(callerSnapshot(root)!==snapshot)throw Error('caller state changed; publication retained without rollback');
    return result;
  } catch (error) {
    result.reason=error.message;
    if (result.publication === 'verified' || result.publication === 'uncertain') result.status='partial';
    return result;
  }
}
