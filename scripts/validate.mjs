import { readdirSync, readFileSync, existsSync } from 'node:fs';
const required = ['AGENTS.md','README.md','README.pt-BR.md','CONTRIBUTING.md','CHANGELOG.md','VERSION','architectures','profiles','templates/ARCHITECTURE.md','agents','skills','standards','workflows','templates','integrations','evals','docs'];
const errors = required.filter(p => !existsSync(p)).map(p => 'Missing: '+p);
if (existsSync('skills')) for (const d of readdirSync('skills',{withFileTypes:true}).filter(x=>x.isDirectory())) {
 const p = 'skills/'+d.name+'/SKILL.md';
 if (!existsSync(p)) errors.push('Missing: '+p);
 else if (!readFileSync(p,'utf8').startsWith('---\nname: '+d.name+'\n')) errors.push('Invalid skill metadata: '+p);
}
if (existsSync('pt-BR')) errors.push('Duplicate instruction tree: pt-BR');
if (errors.length) { console.error(errors.join('\n')); process.exitCode=1; } else console.log('Structure validation passed');
