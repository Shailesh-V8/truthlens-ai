'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const allowed = new Set(['MIT','ISC','Apache-2.0','BSD-2-Clause','BSD-3-Clause','0BSD','CC0-1.0','Unlicense']);
// Deliberately conservative: do not infer permission from an OR/GPL expression.
// Only individual allowlisted SPDX IDs, or expressions exclusively made up of
// allowlisted IDs, can pass. Unrecognized metadata must receive human review.
function isAllowed(license) {
  if (typeof license !== 'string' || !license.trim()) return false;
  if (allowed.has(license)) return true;
  // Only these known expressions are supported until a verified SPDX parser is added.
  return ['(MIT OR CC0-1.0)','(BSD-2-Clause OR MIT OR Apache-2.0)'].includes(license);
}
function inventory(lock) {
  if (lock.lockfileVersion !== 3 || !lock.packages || !lock.packages['']) throw new Error('Expected npm v3 lockfile');
  return Object.entries(lock.packages).filter(([p]) => p).map(([p,v]) => ({
    path:p, name:v.name || p.split('node_modules/').at(-1), version:v.version || null,
    license:typeof v.license === 'string' ? v.license : null, integrity:v.integrity || null,
    resolved:v.resolved || null, optional:!!v.optional, dev:!!v.dev,
    status:isAllowed(v.license) && typeof v.version==='string' && /^sha(512|384|256)-/.test(v.integrity||'') &&
      /^https:\/\/registry\.npmjs\.org\//.test(v.resolved||'') ? 'preliminary-allowed' : 'review-required'
  }));
}
function buildSBOM(lock, rows, digest) {
  return {bomFormat:'CycloneDX',specVersion:'1.5',version:1,
    metadata:{component:{type:'application',name:lock.name,version:lock.version},
      properties:[{name:'behaviq:scope',value:'npm lockfile only; native Maven, models, assets and actual bundle require separate inventory'},{name:'behaviq:lockfile-sha256',value:digest}]},
    components:rows.map(r=>({type:'library','bom-ref':r.path,name:r.name,...(r.version?{version:r.version}:{}),
      ...(r.license?{licenses:[{expression:r.license}]}:{}),
      ...(r.resolved?{externalReferences:[{type:'distribution',url:r.resolved}]}:{}),
      properties:[{name:'behaviq:review-status',value:r.status},{name:'behaviq:optional',value:String(r.optional)},{name:'behaviq:dev',value:String(r.dev)},...(r.integrity?[{name:'npm:integrity',value:r.integrity}]:[])]}))};
}
function collectNotices(rows) {
  const notes=[],missing=[],notInstalled=[];
  for(const r of rows) {
    const dir=path.resolve(root,r.path);
    if(!dir.startsWith(root+path.sep))throw new Error('Unexpected path');
    if(!fs.existsSync(dir)){notInstalled.push(r.path);continue;}
    const files=fs.readdirSync(dir,{withFileTypes:true}).filter(f=>f.isFile()&&/^(licen[sc]e|copying|copyright|notice|third.party.notices?)(?:[._-].*)?$/i.test(f.name));
    if(!files.length)missing.push(r.path);
    for(const f of files)notes.push('--- '+r.name+'@'+r.version+' / '+r.path+'/'+f.name+' ---\n'+fs.readFileSync(path.join(dir,f.name),'utf8'));
  }
  return {text:notes.join('\n\n'),missing,notInstalled};
}
function main(){
  const raw=fs.readFileSync(path.join(root,'package-lock.json'),'utf8'), lock=JSON.parse(raw);
  const rows=inventory(lock), digest=crypto.createHash('sha256').update(raw).digest('hex');
  const sbom=buildSBOM(lock,rows,digest), output=path.join(root,'SBOM.json');
  // Stable, reproducible snapshot. In CI, mismatch also fails the gate.
  const sbomText=JSON.stringify(sbom)+'\n';
  const refresh=process.argv.includes('--inventory');
  if(refresh)fs.writeFileSync(output,sbomText);
  else if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==sbomText){console.error('SBOM does not match lockfile; regenerate and review.');process.exitCode=1;}
  const blocked=rows.filter(r=>r.status==='review-required');
  console.log('npm inventory: '+rows.length+' entries; '+blocked.length+' require review');
  for(const r of blocked)console.error('REVIEW '+r.path+'@'+r.version+' '+(r.license||'UNKNOWN'));
  if(process.argv.includes('--notices')){
    const n=collectNotices(rows);fs.mkdirSync(path.join(root,'compliance-output'),{recursive:true});
    fs.writeFileSync(path.join(root,'compliance-output','npm-notices.txt'),n.text);
    fs.writeFileSync(path.join(root,'compliance-output','notice-gaps.json'),JSON.stringify({missing:n.missing,notInstalled:n.notInstalled},null,2));
    console.log('Notice gaps: '+n.missing.length+' installed packages lack a top-level notice; '+n.notInstalled.length+' optional or absent paths to reconcile against artifact.');
    if(n.missing.length)process.exitCode=1;
  }
  if(blocked.length)process.exitCode=1;
}
if(require.main===module) main();
module.exports={isAllowed,inventory,buildSBOM};
