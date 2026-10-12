import {readFileSync,writeFileSync,readdirSync,mkdirSync,copyFileSync,existsSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const root='C:/Dev/osgk-task-7-2-1a6f4eed',target=process.cwd()+'/openspec/changes/project-scoped-version-pinned-pi-extension/evidence/three-host/windows-laptop';
mkdirSync(target+'/captures',{recursive:true});mkdirSync(target+'/scripts',{recursive:true});
const clean=x=>Array.isArray(x)?x.filter(y=>!(/thinking|reasoning/.test(y?.type??''))).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['encrypted_content','thinkingSignature','signature','reasoningText','apiKey','access_token','refresh_token'].includes(k)).map(([k,v])=>[k,clean(v)])):typeof x==='string'?x.replace(/Bearer [A-Za-z0-9._-]+/g,'Bearer [redacted]'):x;
const decode=b=>b[0]===255&&b[1]===254?b.subarray(2).toString('utf16le'):b.toString('utf8').replace(/^\uFEFF/,'');
for(const name of readdirSync(root+'/scripts'))copyFileSync(root+'/scripts/'+name,target+'/scripts/'+name);
const storage=[];
for(const name of readdirSync(root+'/captures')){
 const bytes=readFileSync(root+'/captures/'+name);
 if(name.endsWith('.jsonl')||name.endsWith('.jsonl.gz'))continue;
 if(name==='paseo-integration.mjs'){writeFileSync(target+'/captures/'+name+'.gz',gzipSync(bytes));storage.push({capture:name+'.gz',originalBytes:bytes.length,originalSha256:createHash('sha256').update(bytes).digest('hex'),bytePreservingCompression:true});continue;}
 if(name.endsWith('.gz')){copyFileSync(root+'/captures/'+name,target+'/captures/'+name);continue;}
 let text=decode(bytes);
 let outputName=name;
 if(name.endsWith('.json')){try{text=JSON.stringify(clean(JSON.parse(text)),null,2)+'\n';}catch{if(name.endsWith('timeline.json'))outputName=name.replace(/\.json$/,'.txt');else throw Error('capture-json-invalid:'+name);}}
 writeFileSync(target+'/captures/'+outputName,text);
}
for(const name of readdirSync(root+'/captures').filter(n=>n.endsWith('.jsonl'))){const content=decode(readFileSync(root+'/captures/'+name)).trim().split('\n').filter(Boolean).map(s=>JSON.stringify(clean(JSON.parse(s)))).join('\n')+'\n';writeFileSync(target+'/captures/'+name+'.gz',gzipSync(Buffer.from(content)));}
copyFileSync(root+'/budget.json',target+'/captures/budget.json');
writeFileSync(target+'/capture-storage.json',JSON.stringify({sanitization:'Exclude authentication/catalogue files and thinking/secret content; text command captures normalized from Windows UTF-16 to UTF-8; retain native identities/source paths and reasoning settings.',compressed:storage},null,2)+'\n');
console.log(JSON.stringify({target,captures:readdirSync(target+'/captures').length}));
