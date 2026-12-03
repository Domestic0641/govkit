// A stand-in for the `openspec` CLI (OSGK_OPENSPEC_CLI) for the kit's checks: a real `openspec` start costs about 1 s, and a check
// group starts it 7 to 10 times. `openspecMemo(dir)` writes an executable that answers the read-only subcommands (`--version`,
// `list`, `status`, `instructions`, `show`) from a cache in `dir`, keyed by the arguments, the working folder and the size and
// modification time of every file under the `openspec/` folder that serves it; on a miss it runs the real CLI, keeps its standard
// output, standard error and exit code, and returns them unchanged. Every other subcommand (`archive`, `validate`, anything
// else) runs the real CLI every time, and a file it writes under `openspec/` changes the key of the next read. The cache lives
// in `dir`, which the caller removes at exit. A test-only library; importing it runs nothing.
// The real CLI is OSGK_REAL_OPENSPEC, else the first `openspec` on PATH when the stand-in is written. Each call is appended to
// OSGK_MEMO_LOG when that is set in the checker's environment when the stand-in is written (a group's own cleaned environment never sees it): the check unit (checker:group) that ran it, "hit" or "miss" or "real", then the arguments.
import {mkdirSync, writeFileSync, chmodSync, existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';

// Returns {bin: null} when no real `openspec` is found, so a host without it keeps the checker's own behaviour.
const whichOpenspec = () => { try { return execFileSync('which', ['openspec'], {encoding: 'utf8'}).trim(); } catch { return ''; } };
export function openspecMemo(dir, real = process.env.OSGK_REAL_OPENSPEC || whichOpenspec()) {
  if (!real) return {bin: null, log: null};
  mkdirSync(join(dir, 'cache'), {recursive: true});
  const bin = join(dir, 'openspec');
  writeFileSync(bin, `#!${process.execPath}
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const REAL=${JSON.stringify(real)},CACHE=${JSON.stringify(join(dir, 'cache'))},a=process.argv.slice(2);
const READ=['--version','list','status','instructions','show'];
const unit=()=>{let p=process.ppid;for(let i=0;i<30&&p>1;i++){try{const c=fs.readFileSync('/proc/'+p+'/cmdline','utf8').split('\\0').join(' ');const m=/check-([a-z]+)\\.mjs\\s*(?:--only=|--section=)?(\\d*)/.exec(c);if(m)return m[1]+':'+m[2];p=Number(fs.readFileSync('/proc/'+p+'/stat','utf8').split(') ')[1].split(' ')[1])}catch{return'-'}}return'-'};
const LOG=${JSON.stringify(process.env.OSGK_MEMO_LOG || '')};
const log=(w)=>{if(LOG)try{fs.appendFileSync(LOG,unit()+' '+w+' '+a.join(' ')+'\\n')}catch{}};
const run=()=>cp.spawnSync(REAL,a,{env:process.env,cwd:process.cwd(),maxBuffer:1<<28});
const send=r=>{if(r.stdout&&r.stdout.length)process.stdout.write(r.stdout);if(r.stderr&&r.stderr.length)process.stderr.write(r.stderr);process.exit(r.status===null?1:r.status)};
if(!READ.includes(a[0])){log('real');send(run())}
const root=(()=>{let d=process.cwd();for(;;){if(fs.existsSync(path.join(d,'openspec')))return path.join(d,'openspec');const p=path.dirname(d);if(p===d)return null;d=p}})();
const h=crypto.createHash('sha256');h.update(JSON.stringify([a,process.cwd(),root]));
const walk=d=>{let es;try{es=fs.readdirSync(d,{withFileTypes:true})}catch{return}es.sort((x,y)=>x.name<y.name?-1:1);for(const e of es){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else{try{const s=fs.statSync(p);h.update(p+'\\0'+s.size+'\\0'+s.mtimeMs+'\\n')}catch{}}}};
if(root)walk(root);
const f=path.join(CACHE,h.digest('hex')+'.json');
if(fs.existsSync(f)){const c=JSON.parse(fs.readFileSync(f,'utf8'));log('hit');send({stdout:Buffer.from(c.out,'base64'),stderr:Buffer.from(c.err,'base64'),status:c.status})}
const r=run();log('miss');
if(!r.error){const t=f+'.'+process.pid;fs.writeFileSync(t,JSON.stringify({out:Buffer.from(r.stdout||'').toString('base64'),err:Buffer.from(r.stderr||'').toString('base64'),status:r.status===null?1:r.status}));fs.renameSync(t,f)}
send(r);
`);
  chmodSync(bin, 0o755);
  return {bin, log: process.env.OSGK_MEMO_LOG ?? null};
}
