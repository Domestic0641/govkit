// Evidence apparatus for change weight-design-catalogue (task 12.2). Read-only. Usage, from the repository root:
// node openspec/changes/weight-design-catalogue/evidence/check-summaries.mjs openspec/changes/weight-design-catalogue/rule-summaries.md
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const root=process.cwd(), K=root+'/openspec-kit2';
const {parse}=await import(K+'/bin/lib/framework.mjs');
const rs=readFileSync(process.argv[2],'utf8');
const drafts=new Map([...rs.matchAll(/^## `([^`]+)`\n\n([\s\S]+?)\n(?=\n## |$)/gm)].map(m=>[m[1],m[2].trim()]));
const now=parse(readFileSync(K+'/framework.md','utf8'));
const base=parse(execFileSync('git',['show','ae3da12d1:openspec-kit2/framework.md'],{encoding:'utf8',maxBuffer:1<<26}));
let eq=0,bad=[],enc=0,over=[],other=[];
for(const r of now.rules){const v=String(r.fields.Intent??'').trim();
 if(v===drafts.get(r.id))eq++;else bad.push(r.id);
 if(/Encourage:/.test(v))enc++;
 if(Buffer.byteLength(v)>350)over.push(r.id);
 const b=base.rules.find(x=>x.id===r.id);
 for(const k of new Set([...Object.keys(r.fields),...Object.keys(b.fields)])) if(k!=='Intent'&&String(r.fields[k])!==String(b.fields[k]))other.push(r.id+':'+k);}
const sizes=now.rules.map(r=>Buffer.byteLength(String(r.fields.Intent))).sort((a,b)=>a-b);
console.log(JSON.stringify({rules:now.rules.length,drafts:drafts.size,equal:eq,notEqual:bad,encourage:enc,over350:over,max:sizes.at(-1),mean:Math.round(sizes.reduce((a,b)=>a+b)/sizes.length),otherFieldChanges:other,topicsSame:JSON.stringify(now.topics??null)===JSON.stringify(base.topics??null)}));
