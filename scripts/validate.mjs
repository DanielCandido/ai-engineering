import { readdirSync, readFileSync, existsSync } from 'node:fs';
const errors = [];
const dirs = ['agents','skills','standards','workflows','templates','integrations','evals','docs'];
function walk(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):[dir+'/'+e.name]); }
for (const root of ['','pt-BR/']) {
 for (const path of ['AGENTS.md','README.md','CONTRIBUTING.md','CHANGELOG.md',...dirs]) if(!existsSync(root+path)) errors.push('Missing: '+root+path);
 if(existsSync(root+'skills')) for(const d of readdirSync(root+'skills',{withFileTypes:true}).filter(e=>e.isDirectory())) {
 const path=root+'skills/'+d.name+'/SKILL.md';
 if(!existsSync(path)||!readFileSync(path,'utf8').startsWith('---\nname: '+d.name+'\n')) errors.push('Invalid skill: '+path);
 }
}
for(const dir of dirs) if(existsSync(dir)&&existsSync('pt-BR/'+dir)) {
 for(const path of walk(dir).filter(p=>p.endsWith('.md'))) if(!existsSync('pt-BR/'+path)) errors.push('Missing translation: '+path);
 for(const path of walk('pt-BR/'+dir).filter(p=>p.endsWith('.md'))) if(!existsSync(path.slice(6))) errors.push('Missing English counterpart: '+path);
}
if(!existsSync('VERSION')) errors.push('Missing VERSION');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('Structure and language parity passed');
