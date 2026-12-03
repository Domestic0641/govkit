// A stand-in `paseo` for the kit's checks, so that no check group reaches the live Paseo daemon (a live `paseo ls` costs about
// 1.5 s a call and answers from the owner's own sessions). `fakePaseo(dir, agents)` writes an executable that answers the
// read-only calls from the agent records, and returns {bin, calls}. A test-only library; importing it runs nothing.
// agents: {<id>: {id, name?, status?, cwd?, labels?, archived?, parent?}}. Calls it does not know exit 1, as a Paseo that
// cannot do it would, and are logged in `calls.log` beside it.
import {mkdirSync, writeFileSync, readFileSync, chmodSync, existsSync} from 'node:fs';
import {join} from 'node:path';

export function fakePaseo(dir, agents = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'agents.json'), log = join(dir, 'calls.log'), bin = join(dir, 'paseo');
  writeFileSync(data, JSON.stringify(agents));
  writeFileSync(bin, `#!${process.execPath}
const fs=require('fs');const a=process.argv.slice(2);fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(a)+'\\n');
const F=${JSON.stringify(data)};const d=JSON.parse(fs.readFileSync(F,'utf8'));const out=x=>{console.log(typeof x==='string'?x:JSON.stringify(x));process.exit(0)};
const ag=Object.values(d).filter(x=>x&&x.id);
if(a[0]==='ls'){let l=ag;if(!a.includes('--all'))l=l.filter(x=>!x.archived);const i=a.indexOf('--label');if(i>=0){const [k,...v]=a[i+1].split('=');l=l.filter(x=>(x.labels||{})[k]===v.join('='))}out(l.map(x=>({id:x.id,name:x.name,status:x.archived?'closed':x.status||'idle',cwd:x.cwd})))}
if(a[0]==='inspect'){const x=d[a[1]];if(!x){console.error('not found');process.exit(1)}out({Id:x.id,Name:x.name,Provider:'pi',Model:'m',Thinking:'low',Status:x.status||'idle',Archived:!!x.archived,Cwd:x.cwd,ParentAgentId:x.parent||null})}
if(a[0]==='logs'){const x=d[a[1]];out(x&&x.reply||'')}
if((a[0]==='workspace'||a[0]==='project'||a[0]==='provider')&&(a[1]==='ls'||a[1]==='models'))out([]);
if(a[0]==='agent'&&a[1]==='update'){const x=d[a[2]]||(d[a[2]]={id:a[2],labels:{}});for(let i=3;i<a.length;i++){if(a[i]==='--name')x.name=a[++i];else if(a[i]==='--label'){const [k,...v]=a[++i].split('=');(x.labels=x.labels||{})[k]=v.join('=')}}fs.writeFileSync(F,JSON.stringify(d));out('updated')}
console.error('fake paseo: unsupported call '+a.join(' '));process.exit(1);
`);
  chmodSync(bin, 0o755);
  return {bin, log, calls: () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []};
}
