import {resolve, sep} from 'node:path';
import {existsSync, realpathSync, readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {git,resolveIntegrationTopology,fetchDefault,remoteTip,guardedPush} from './integrate.mjs';
import {resolvePaseoLauncher,parseWorkspaceInventory} from './governed-workspace.mjs';
import {inspectGitHubRepositoryPolicy,createGhApiReader} from './github-repository-policy.mjs';
export const CLEANUP_SCHEMA='osgk-branch-cleanup/v1';
export const CLEANUP_HELP=`Usage: ./osgk branch-cleanup (--branch <name> | --sweep) [--target <repository>] [--dry-run] [--release-file <file> --operation-id <id>] [--eligible-prefix <prefix/> ...] [--json]
Completion only: --local-only --integration-tip <M> --default-branch <name> (no remote mutation).
Eligible: improvement/*, roadmap/*, change/*, osgk/upgrade-*, osgk/install-*.
--eligible-prefix (repeatable, e.g. job/) only adds an eligible family for this run; every retention guard still applies, and archive/ is refused.
Inventory first. Missing current exact release evidence retains candidates.
Published mode also fast-forwards the local default when safe (see localDefault; never blocks).
Example: ./osgk branch-cleanup --sweep --dry-run --json
Paseo-held, current, primary, unsafe and unknown state is retained.
`;
export function validateEligiblePrefix(prefix) {
  const segments=typeof prefix==='string'&&prefix.endsWith('/')?prefix.slice(0,-1).split('/'):[];
  if(!segments.length||segments[0]==='archive'||prefix.includes('..')||prefix.includes('@{')||/[\x00-\x20~^:?*\[\]\\]/u.test(prefix)||segments.some(p=>!p||p.startsWith('-')||p.startsWith('.')||p.endsWith('.lock')))throw Error('unsafe eligible prefix');
  return prefix;
}
export function eligibleBranch(branch,extraPrefixes=[]) { return !branch.startsWith('archive/')&&(/^(?:(?:improvement|roadmap|change)\/.+|osgk\/(?:upgrade|install)-.+)$/u.test(branch)||extraPrefixes.some(p=>branch.length>p.length&&branch.startsWith(p))); }
export function parseCleanupArgs(args,root) {
  const options={target:resolve(root)}, seen=new Set();
  for(let i=0;i<args.length;i++) {
    const key=args[i];
    if(key==='--eligible-prefix'){
      if(!args[i+1]||args[i+1].startsWith('-'))throw Error('missing cleanup value');
      const prefix=validateEligiblePrefix(args[++i]);(options.eligiblePrefixes??=[]).includes(prefix)||options.eligiblePrefixes.push(prefix);continue;
    }
    if(seen.has(key)||!['--branch','--sweep','--target','--dry-run','--release-file','--local-only','--integration-tip','--default-branch','--operation-id','--json'].includes(key))throw Error('invalid or duplicate cleanup option');
    seen.add(key);const name=key.slice(2).replace(/-([a-z])/gu,(_,c)=>c.toUpperCase());
    if(['--sweep','--dry-run','--local-only','--json'].includes(key)){options[name]=true;continue;}
    if(!args[i+1]||args[i+1].startsWith('-'))throw Error('missing cleanup value');options[name]=args[++i];
  }
  if(Boolean(options.branch)===Boolean(options.sweep))throw Error('exactly one of --branch or --sweep required');
  if(options.branch && (options.branch.includes('..')||/[\x00-\x20~^:?*\[\]\\]/u.test(options.branch)||options.branch.includes('@{')||options.branch.startsWith('/')||options.branch.endsWith('/')))throw Error('unsafe cleanup branch');
  if(Boolean(options.localOnly)!==Boolean(options.integrationTip)||options.integrationTip&&!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u.test(options.integrationTip))throw Error('local-only requires exact integration tip');
  if(options.localOnly&&!options.defaultBranch)throw Error('local-only requires qualified --default-branch');
  if(options.defaultBranch&&!options.localOnly)throw Error('--default-branch is local-only');
  options.target=resolve(options.target);return options;
}
export function cleanupResult(options={},reason=null){return {schema:CLEANUP_SCHEMA,repository:options.target??null,mode:options.localOnly?'local-only':options.dryRun?'inventory':'published',defaultBranch:null,defaultTip:null,status:'stopped',candidates:[],localDefault:options.dryRun||options.localOnly?{status:'not-applicable',before:null,after:null,reason:options.dryRun?'inventory mode':'local-only mode'}:null,reason};}
const out=(root,args)=>git(root,args).stdout.trim();
const contains=(root,tip,target)=>git(root,['merge-base','--is-ancestor',tip,target],{allowFailure:true}).status===0;
function worktrees(root){
  return git(root,['worktree','list','--porcelain','-z']).stdout.split('\0\0').filter(Boolean).map(record=>{
    const fields=Object.fromEntries(record.split('\0').filter(Boolean).map(line=>{const n=line.indexOf(' ');return n<0?[line,true]:[line.slice(0,n),line.slice(n+1)];}));
    return {path:fields.worktree,tip:fields.HEAD,branch:fields.branch?.replace(/^refs\/heads\//u,''),locked:fields.locked!==undefined,prunable:fields.prunable!==undefined};
  });
}
function paseoMembership(root,trees,release,branch){
  const launcher=resolvePaseoLauncher();
  if(!launcher.executable){
    const unknown={known:false,paths:[],reason:'Paseo inventory unavailable'};
    if(launcher.error!=='launcher-not-found'||Object.keys(process.env).some(key=>key.startsWith('PASEO_')))return unknown;
    for(const tree of trees){
      if(!existsSync(tree.path))continue;
      const directory=git(tree.path,['rev-parse','--absolute-git-dir'],{allowFailure:true});
      if(directory.status!==0||existsSync(resolve(directory.stdout.trim(),'paseo')))return unknown;
    }
    const entry=release?.candidates.find(candidate=>candidate.branch===branch);
    const native=entry?.nativeOwnership;
    const valid=native&&typeof native.provenance==='string'&&native.provenance.trim()&&
      ((entry.sourceKind==='same-operation'&&native.kind==='creator-native'&&entry.creationIdentity&&entry.endOfUse===true)||
       (entry.sourceKind==='owner-release'&&native.kind==='owner-native'));
    return valid?{known:true,paths:[],source:'qualified native release'}:{...unknown,reason:'native ownership evidence missing'};
  }
  const args=['workspace','ls','--json'];
  const r=launcher.invocation==='cmd'?spawnSync(process.env.ComSpec??'cmd.exe',['/d','/s','/v:off','/c',`""${launcher.executable}" workspace ls --json"`],{encoding:'utf8',windowsVerbatimArguments:true}):spawnSync(launcher.executable,args,{encoding:'utf8'});
  if(r.status!==0)return {known:false,paths:[],reason:'Paseo inventory unavailable'};
  try{return {known:true,paths:parseWorkspaceInventory(r.stdout).map(x=>existsSync(x.cwd)?realpathSync(x.cwd):resolve(x.cwd))};}catch{return {known:false,paths:[],reason:'Paseo inventory malformed'};}
}
function readRelease(options,repository,common){
  const input=options.release??(options.releaseFile?JSON.parse(readFileSync(options.releaseFile,'utf8')):null);
  if(!input)return null;
  // An operation identity is previewed by inventory and returned unchanged by
  // the calling workflow. It binds transport, not the truth of owner assertions.
  if(input.repository!==repository||input.commonDirectory!==common)throw Error('release identity mismatch');
  if(typeof input.operationId!=='string'||!input.operationId||!Array.isArray(input.candidates))return null;
  if(!options.operationId||input.operationId!==options.operationId)return null;
  return input;
}
function startupCheckout(cwd){
  const top=spawnSync('git',['--no-optional-locks','-C',cwd,'rev-parse','--show-toplevel'],{encoding:'utf8',env:{...process.env,LC_ALL:'C',LANGUAGE:''}});
  if(top.error||top.status!==0){
    // Outside any repository there is nothing to protect and nothing granted.
    if(/not a git repository/u.test(top.stderr??''))return null;
    throw Error('startup checkout qualification unavailable');
  }
  const root=realpathSync(top.stdout.trim());
  return {root,common:realpathSync(resolve(root,out(root,['rev-parse','--git-common-dir'])))};
}
function qualify({root,common,primary,protectedPaths,branch,defaultBranch,target,release,membership,trees,localTip,remoteOid,options}){
  const held=trees.filter(t=>t.branch===branch);
  const candidate={branch,localTip,remoteTip:remoteOid,worktreePaths:held.map(t=>t.path),local:localTip?'retained':'absent',remote:remoteOid?'retained':'absent',reason:null,verification:'not-attempted'};
  const retain=reason=>({...candidate,reason});
  if(branch===defaultBranch||!eligibleBranch(branch,options.eligiblePrefixes))return retain('excluded branch');
  if(!localTip&&!remoteOid)return {...candidate,reason:'verified absent',verification:'verified'};
  if(held.length>1)return retain('ambiguous worktree ownership');
  if(localTip&&remoteOid&&localTip!==remoteOid)return retain('divergent local and remote tips');
  const expected=localTip??remoteOid;
  if(!contains(root,expected,target))return retain('tip not contained in integration target');
  if(!membership.known)return retain(membership.reason);
  const tree=held[0];
  if(tree&&(tree.locked||tree.prunable||!existsSync(tree.path)))return retain('locked missing or prunable worktree');
  if(tree){
    const canonical=realpathSync(tree.path);
    if(canonical!==resolve(tree.path)||canonical===root||canonical===primary||protectedPaths.includes(canonical))return retain('current primary or ambiguous worktree');
    if(trees.some(other=>other!==tree&&(canonical.startsWith(resolve(other.path)+sep)||resolve(other.path).startsWith(canonical+sep))))return retain('nested or foreign worktree');
    if(membership.paths.includes(canonical))return retain('Paseo-held worktree');
    const gitDir=out(tree.path,['rev-parse','--absolute-git-dir']);
    if(existsSync(resolve(gitDir,'paseo')))return retain('Paseo metadata retains ownership');
    if(realpathSync(resolve(tree.path,out(tree.path,['rev-parse','--git-common-dir'])))!==common)return retain('foreign repository');
    if(git(tree.path,['status','--porcelain=v1','-z','--untracked-files=all','--ignored=matching']).stdout)return retain('dirty or recovery files present');
    for(const marker of ['MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','BISECT_LOG','rebase-merge','rebase-apply'])if(existsSync(resolve(tree.path,out(tree.path,['rev-parse','--git-path',marker]))))return retain('active Git operation');
  }
  // Workspace inventory paths also identify branch ownership through registered
  // worktrees, including retained/inactive records. Absence is not age-based.
  if(held.some(t=>membership.paths.includes(resolve(t.path))))return retain('Paseo-held branch');
  const entry=release?.candidates.find(c=>c.branch===branch&&c.worktreePath===(tree?realpathSync(tree.path):null)&&c.expectedLocalTip===localTip&&c.expectedRemoteTip===remoteOid);
  if(!entry||!['owner-release','same-operation'].includes(entry.sourceKind)||typeof entry.provenance!=='string'||!entry.provenance.trim()||entry.operationId!==release.operationId)return retain('missing stale or withheld exact release');
  if(entry.sourceKind==='same-operation'&&(!entry.creationIdentity||entry.endOfUse!==true))return retain('creator end-of-use evidence missing');
  return {...candidate,reason:'eligible with current exact release',eligible:true};
}
function advanceLocalDefault({root,primary,protectedPaths,defaultBranch,target,topology}){
  const ref=`refs/heads/${defaultBranch}`;
  const observe=()=>{const r=git(root,['rev-parse','--verify','--quiet',ref],{allowFailure:true});return r.status===0?r.stdout.trim():null;};
  let before=null;
  const retained=reason=>({status:'retained',before,after:observe(),reason});
  try{
    before=observe();
    if(!before)return retained('local default branch absent');
    if(before===target)return {status:'current',before,after:before,reason:'local default already current'};
    if(!contains(root,before,target))return retained('local default has commits not in published default');
    if(remoteTip(root,topology.remote,topology.ref)!==target)return retained('default moved before local update');
    const holder=worktrees(root).find(tree=>tree.branch===defaultBranch);
    let primaryHolder=false;
    if(!holder)git(root,['update-ref',ref,target,before]);
    else{
      const path=existsSync(holder.path)?realpathSync(holder.path):resolve(holder.path);
      if(path!==primary)return retained('default held by a non-primary worktree');
      if(protectedPaths.includes(path))return retained('default held by the invoking checkout');
      primaryHolder=true;
      const status=()=>out(primary,['status','--porcelain','--untracked-files=no']);
      const tracked=status();
      if(tracked)return retained('main checkout has uncommitted tracked changes');
      const directory=resolve(primary,out(primary,['rev-parse','--git-dir']));
      for(const marker of ['MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','BISECT_LOG'])if(existsSync(resolve(directory,marker)))return retained('operation in progress in main checkout');
      const head=out(primary,['rev-parse','HEAD']);
      const merged=git(primary,['merge','--ff-only','--no-overwrite-ignore','--no-edit',target],{allowFailure:true});
      if(merged.status!==0){
        if(observe()===before&&out(primary,['rev-parse','HEAD'])===head&&status()===tracked)return retained('untracked or ignored files in the way in main checkout');
        throw Error('fast-forward failed');
      }
    }
    if(observe()!==target||(primaryHolder&&out(primary,['rev-parse','HEAD'])!==target))throw Error('updated state did not match published default');
    return {status:'advanced',before,after:target,reason:'fast-forwarded to published default'};
  }catch(error){
    let after=null;try{after=observe();}catch{}
    return {status:'retained',before,after,reason:`local default update failed or unverified: ${error.message}; run git merge --ff-only ${topology.remote}/${defaultBranch} when ready`};
  }
}
export async function cleanupBranches(options){
  const result=cleanupResult(options);result.limitations='Release assertions are workflow-qualified, not authenticated; arbitrary external filesystem users cannot be excluded by Git.';
  try{
    const root=realpathSync(out(options.target,['rev-parse','--show-toplevel']));
    const common=realpathSync(resolve(root,out(root,['rev-parse','--git-common-dir'])));
    const initialTrees=worktrees(root),primary=realpathSync(initialTrees[0]?.path);
    // --target selects the repository; it never redefines the real startup
    // checkout, which stays protected whenever it shares this repository.
    const startup=startupCheckout(process.cwd());
    const protectedPaths=[...(options.protectedPaths??[]),...(startup&&startup.common===common?[startup.root]:[])];
    result.startupCheckout=startup?.root??null;
    let topology,target,defaultBranch;
    if(options.localOnly){
      defaultBranch=options.defaultBranch;
      if(!defaultBranch||git(root,['check-ref-format',`refs/heads/${defaultBranch}`],{allowFailure:true}).status!==0)throw Error('qualified local default unavailable');
      target=out(root,['rev-parse',`refs/heads/${defaultBranch}`]);
      if(target!==options.integrationTip)throw Error('local integration tip mismatch');
    }else{topology=resolveIntegrationTopology(root);target=fetchDefault(topology);defaultBranch=topology.defaultBranch;}
    Object.assign(result,{repository:primary,invokingCheckout:root,commonDirectory:common,defaultBranch,defaultTip:target,operationId:options.operationId??null});
    const release=readRelease(options,primary,common);result.operationId=release?.operationId??options.operationId??null;
    const localRefs=()=>new Map(out(root,['for-each-ref','--format=%(refname:short) %(objectname)','refs/heads']).split('\n').filter(Boolean).map(line=>line.split(' ')));
    const remoteRefs=()=>options.localOnly?new Map():new Map(out(root,['ls-remote','--heads',topology.remote]).split('\n').filter(Boolean).map(line=>{const [oid,ref]=line.split('\t');return [ref.replace(/^refs\/heads\//u,''),oid];}));
    const locals=localRefs(),remotes=remoteRefs();
    const branches=options.branch?[options.branch]:[...new Set([...locals.keys(),...remotes.keys()])].filter(b=>b!==defaultBranch&&eligibleBranch(b,options.eligiblePrefixes)).sort();
    for(const branch of branches){
      const assess=()=>qualify({root,common,primary,protectedPaths,branch,defaultBranch,target,release,membership:paseoMembership(root,worktrees(root),release,branch),trees:worktrees(root),localTip:localRefs().get(branch)??null,remoteOid:remoteRefs().get(branch)??null,options});
      let c=assess();result.candidates.push(c);
      if(!c.eligible||options.dryRun)continue;
      if(c.remoteTip&&!options.localOnly){
        const identity=topology.url.match(/^(?:https:\/\/github\.com\/|git@github\.com:)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?$/u)?.[1];
        if(!identity){c.reason='remote ownership/protection identity unavailable';continue;}
        const request=createGhApiReader({cwd:root});
        const report=await inspectGitHubRepositoryPolicy({repository:identity,branch,request});
        const pulls=await request(`/repos/${identity}/pulls?state=open&head=${encodeURIComponent(identity.split('/')[0]+':'+branch)}`);
        if(report.route!=='direct-eligible'||report.sources.protected!==false||pulls.status!==200||!Array.isArray(pulls.body)||pulls.body.length){c.reason='remote protection or intake ownership unresolved';continue;}
      }
      // Every destructive boundary reobserves the full production predicates.
      const original={local:c.localTip,remote:c.remoteTip,path:c.worktreePaths[0]??null};
      const fresh=assess();
      if(!fresh.eligible||fresh.localTip!==original.local||fresh.remoteTip!==original.remote){c.reason='facts changed before removal';continue;}
      if(!options.localOnly&&remoteTip(root,topology.remote,topology.ref)!==target){c.reason='default moved before cleanup';continue;}
      try{
        if(original.path){git(root,['worktree','remove',original.path]);if(existsSync(original.path)||worktrees(root).some(t=>t.path===original.path))throw Error('worktree absence not verified');c.worktreeRemoved=true;}
        if(original.local){
          const nowTrees=worktrees(root),nowMembership=paseoMembership(root,nowTrees,release,branch);
          if(!nowMembership.known||nowTrees.some(t=>t.branch===branch))throw Error('ownership or occupancy changed before ref deletion');
          if(out(root,['rev-parse',`refs/heads/${branch}`])!==original.local||!contains(root,original.local,target))throw Error('local tip moved before deletion');
          git(root,['update-ref','-d',`refs/heads/${branch}`,original.local]);
          if(localRefs().has(branch))throw Error('local absence not verified');c.local='removed';
        }
        if(original.remote&&!options.localOnly){
          const nowTrees=worktrees(root),nowMembership=paseoMembership(root,nowTrees,release,branch);
          if(!nowMembership.known||nowTrees.some(t=>t.branch===branch))throw Error('ownership or occupancy changed before remote deletion');
          if(remoteTip(root,topology.remote,`refs/heads/${branch}`)!==original.remote||remoteTip(root,topology.remote,topology.ref)!==target)throw Error('remote facts moved before deletion');
          const zero='0'.repeat(original.remote.length);
          const pushed=guardedPush(root,topology.remote,{localRef:'(delete)',localTip:zero,remoteRef:`refs/heads/${branch}`,oldTip:original.remote});
          c.observedRemoteTip=remoteTip(root,topology.remote,`refs/heads/${branch}`);
          if(c.observedRemoteTip!==null)throw Error(c.observedRemoteTip!==original.remote?'remote tip moved; retained':pushed.status===0?'remote absence not verified':'remote delete failed');c.remote='removed';
        }
        c.reason='eligible state removed';c.verification='verified';
      }catch(error){c.reason=error.message;c.verification='uncertain';result.status='partial';}
    }
    if(!options.dryRun&&!options.localOnly)result.localDefault=advanceLocalDefault({root,primary,protectedPaths,defaultBranch,target,topology});
    if(result.status!=='partial')result.status='assessed';result.reason=options.dryRun?'inventory only; no deletion':'cleanup assessed; retained state is not permission to remove';
    return result;
  }catch(error){result.reason=error.message;return result;}
}
