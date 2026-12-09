#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync, mkdirSync, realpathSync, lstatSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, relative, isAbsolute } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const framework = join(root, '.ai-engineering');
const configPath = join(root, '.agentctl.json');
const repository = 'https://github.com/DanielCandido/ai-engineering.git';
type Selection = { name: string; path: string };
type Config = { schema: 1; profiles: Selection[]; skills: string[]; systemArchitecture?: string };
function fail(message: string): never { throw new Error(message); }
function git(args: string[], cwd = root): string {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', shell: false });
  if (result.error || result.status !== 0) fail(result.error?.message ?? result.stderr.trim() ?? 'Git failed');
  return result.stdout.trim();
}
function safePath(path: string): string {
  if (isAbsolute(path)) fail('Use a project-relative path');
  const target = resolve(root, path);
  const rel = relative(root, target);
  if (rel === '..' || rel.startsWith('..' + (process.platform === 'win32' ? '\\' : '/')) || isAbsolute(rel)) fail('Path escapes project');
  let cursor = target;
  while (cursor !== root) {
    if (existsSync(cursor) && lstatSync(cursor).isSymbolicLink()) fail('Symlink paths are not supported');
    cursor = resolve(cursor, '..');
  }
  return target;
}
function name(value: string | undefined): string {
  if (!value || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) fail('Invalid catalog name');
  return value;
}
function readConfig(): Config {
  const c = JSON.parse(readFileSync(safePath('.agentctl.json'), 'utf8')) as Config;
  if (c.schema !== 1 || !Array.isArray(c.profiles) || !Array.isArray(c.skills)) fail('Invalid config');
  for (const p of c.profiles) { name(p.name); if (typeof p.path !== 'string' || /[\r\n]/.test(p.path)) fail('Invalid profile path'); safePath(p.path); }
  for (const s of c.skills) name(s);
  if (c.systemArchitecture !== undefined && !['monolith','microservices','event-driven'].includes(c.systemArchitecture)) fail('Invalid system architecture');
  return c;
}
function save(c: Config): void { writeFileSync(safePath('.agentctl.json'), JSON.stringify(c, null, 2) + '\n'); }
function requireFramework(): void {
  safePath('.ai-engineering');
  if (!existsSync(join(framework, 'AGENTS.md'))) fail('Run agentctl init first');
}
function catalog(kind: 'profiles' | 'skills', n: string): void {
  const path = kind === 'profiles' ? join(framework, kind, n + '.md') : join(framework, kind, n, 'SKILL.md');
  safePath(relative(root, path));
  if (!existsSync(path)) fail('Unknown ' + kind + ': ' + n);
}
function createOnly(path: string, content: string): void {
  const target = safePath(path);
  if (existsSync(target)) { console.log('Preserved existing ' + path); return; }
  mkdirSync(resolve(target, '..'), { recursive: true });
  writeFileSync(target, content, { flag: 'wx' });
  console.log('Created ' + path);
}
function render(c: Config): string {
  return '# Agentctl managed instructions\n\nRead .ai-engineering/AGENTS.md and the project instructions.\n\n## Profiles\n' +
    c.profiles.map(p => '- Application: ' + p.path + '; read .ai-engineering/profiles/' + p.name + '.md').join('\n') +
    '\n\n## Additional skills\n' + c.skills.map(s => '- .ai-engineering/skills/' + s + '/SKILL.md').join('\n') +
    (c.systemArchitecture ? '\n\n## System architecture\n- .ai-engineering/architectures/system/'+c.systemArchitecture+'.md' : '') + '\n\nSelect only relevant instructions. Preserve approval gates.\n';
}
function generate(c: Config): void {
  const path = safePath('AGENTCTL.md');
  if (existsSync(path) && !readFileSync(path,'utf8').startsWith('# Agentctl managed instructions\n')) fail('AGENTCTL.md is not managed by agentctl');
  writeFileSync(path, render(c));
  createOnly('AGENTS.md', '# Project instructions\n\nRead AGENTCTL.md and ARCHITECTURE.md when present.\n');
  console.log('Updated AGENTCTL.md; ensure existing AGENTS.md references it.');
}
function gitlink(): string {
  const entry = git(['ls-files','--stage','--','.ai-engineering']);
  const match = /^160000 ([a-f0-9]{40}) 0\s+\.ai-engineering$/.exec(entry);
  if (!match) fail('Missing gitlink in index: register and commit .ai-engineering in the primary repository');
  return match[1];
}
function checks(c: Config): {errors:string[]; warnings:string[]} {
  const errors:string[] = [], warnings:string[] = [];
  function check(fn:()=>void) { try { fn(); } catch(e) { errors.push(e instanceof Error?e.message:String(e)); } }
  check(()=>{ if(realpathSync(git(['rev-parse','--show-toplevel']))!==realpathSync(root)) fail('Run from Git repository root'); });
  check(()=>{ if(!existsSync(safePath('.gitmodules'))) fail('Missing .gitmodules'); if(git(['config','-f','.gitmodules','--get','submodule..ai-engineering.path'])!=='.ai-engineering') fail('Invalid submodule mapping'); });
  check(()=>{ const sha=gitlink(); let head=''; try {head=git(['ls-tree','HEAD','.ai-engineering']);} catch {} if(!head.startsWith('160000 commit '+sha+'\t')) warnings.push('Gitlink not committed at current index revision; commit before creating worktrees'); requireFramework(); if(git(['rev-parse','HEAD'],framework)!==sha) fail('Framework revision differs from index; review and stage intentional updates or restore the pinned revision'); });
  check(requireFramework);
  for(const p of c.profiles) {check(()=>catalog('profiles',p.name));check(()=>{const dir=safePath(p.path);if(!existsSync(dir)||!statSync(dir).isDirectory()) fail('Missing application: '+p.path+' ('+p.name+'). Check path, committed files and worktree revision; Git does not track empty directories.');});}
  for(const n of c.skills) check(()=>catalog('skills',n));
  check(()=>{if(!existsSync(safePath('AGENTCTL.md'))||readFileSync(safePath('AGENTCTL.md'),'utf8')!==render(c)) fail('Generated instructions stale; run agentctl sync');});
  check(()=>{if(!existsSync(safePath('AGENTS.md'))||!readFileSync(safePath('AGENTS.md'),'utf8').includes('AGENTCTL.md')) fail('Add a reference to AGENTCTL.md in project AGENTS.md');});
  if(!existsSync(safePath('ARCHITECTURE.md'))) warnings.push('ARCHITECTURE.md absent; run agentctl architecture generate');
  if(!c.systemArchitecture) warnings.push('System architecture not selected in CLI configuration');
  return {errors,warnings};
}
function validate(c:Config):void {
  const {errors,warnings}=checks(c);
  for(const w of warnings) console.log('[WARN] '+w);
  for(const e of errors) console.error('[ERROR] '+e);
  if(errors.length) fail(errors.length+' validation error(s)');
  console.log('Configuration validation passed');
}
function inspect(c:Config):void {
  requireFramework();
  const profiles=c.profiles.map(p=>{
    catalog('profiles',p.name);
    const content=readFileSync(join(framework,'profiles',p.name+'.md'),'utf8');
    const links=Array.from(content.matchAll(/\]\(\.\.\/((?:skills|standards|architectures|agents)\/[^)]+)\)/g),m=>m[1]);
    return {...p,inheritedSkills:links.filter(x=>x.startsWith('skills/')),standards:links.filter(x=>x.startsWith('standards/')),architectures:links.filter(x=>x.startsWith('architectures/')),roles:links.filter(x=>x.startsWith('agents/'))};
  });
  console.log(JSON.stringify({profiles,explicitSkills:c.skills,systemArchitecture:c.systemArchitecture??null,availableAgents:readdirSync(join(framework,'agents')).filter(n=>n.endsWith('.md')),availableWorkflows:readdirSync(join(framework,'workflows')).filter(n=>n.endsWith('.md'))},null,2));
}
function architecture(c:Config):void {
  createOnly('ARCHITECTURE.md','# Project Architecture\n\n## Repository layout\n'+(c.profiles.some(p=>p.name==='fullstack-monorepo')?'Monorepo':'To be defined')+'\n\n## System architecture\n'+(c.systemArchitecture??'To be defined')+'\n\n## Application profiles\n'+c.profiles.map(p=>'- '+p.path+': .ai-engineering/profiles/'+p.name+'.md').join('\n')+'\n\n## Project decisions\nDocument deployment, communication, data ownership and approved deviations. Architectural changes require approval.\n');
}
function main(args: string[]): void {
  const [command, action, value, ...rest] = args;
  if (!command || command === '--help' || command === 'help') {
    console.log('agentctl init [--ref SHA] | profile add NAME [--path DIR] | skill add NAME | setup --target codex|claude-code|orca | validate | sync [--ref SHA] | outdated | bootstrap | inspect | doctor | architecture generate | architecture set monolith|microservices|event-driven');
    return;
  }
  if (command === 'init') {
    if (realpathSync(git(['rev-parse','--show-toplevel'])) !== realpathSync(root)) fail('Run from Git repository root');
    if (action && (action !== '--ref' || !value || !/^[a-f0-9]{40}$/.test(value) || rest.length)) fail('Expected --ref followed by a full commit SHA');
    safePath('.ai-engineering');
    if (!existsSync(framework)) git(['submodule','add',repository,'.ai-engineering']);
    requireFramework();
    if (action === '--ref') {
      if (git(['status','--porcelain'],framework)) fail('Framework has local changes');
      git(['fetch','origin'],framework); git(['checkout','--detach',value],framework);
    }
    git(['add','--','.ai-engineering']);
    if (!existsSync(configPath)) save({schema:1,profiles:[],skills:[]});
    generate(readConfig());
    console.log('Review and commit the submodule revision and generated files.');
    return;
  }
  if(command==='bootstrap') {
    const sha=gitlink();
    if(existsSync(join(framework,'AGENTS.md')) && git(['status','--porcelain'],framework)) fail('Framework has local changes');
    git(['submodule','update','--init','--recursive','--','.ai-engineering']);
    requireFramework(); if(git(['rev-parse','HEAD'],framework)!==sha) fail('Framework revision mismatch');
    validate(readConfig()); return;
  }
  if(command==='doctor'||command==='validate') { if(command==='doctor') { console.log('Node '+process.version); console.log(git(['--version'])); console.log('Git directory: '+git(['rev-parse','--git-dir'])); console.log('Common directory: '+git(['rev-parse','--git-common-dir'])); } validate(readConfig()); return; }
  requireFramework();
  const c = readConfig();
  if(command==='inspect') {inspect(c);return;}
  if(command==='architecture' && action==='generate') {architecture(c);return;}
  if(command==='architecture' && action==='set') {
    if(!value||!['monolith','microservices','event-driven'].includes(value)) fail('Invalid system architecture');
    c.systemArchitecture=value;save(c);generate(c);console.log('Review ARCHITECTURE.md manually if it exists');return;
  }
  if (command === 'profile' && action === 'add') {
    const n = name(value); catalog('profiles',n);
    if (rest.length && (rest.length !== 2 || rest[0] !== '--path')) fail('Expected --path DIR');
    const path = rest[1] ?? '.'; safePath(path);
    if (/[\r\n]/.test(path)) fail('Invalid application path');
    if (!existsSync(safePath(path))) fail('Application path does not exist');
    if (!c.profiles.some(p=>p.name===n && p.path===path)) c.profiles.push({name:n,path});
    save(c); generate(c);
  } else if (command === 'skill' && action === 'add') {
    const n = name(value); catalog('skills',n);
    if (!c.skills.includes(n)) c.skills.push(n);
    save(c); generate(c);
  } else if (command === 'setup' && action === '--target') {
    if (value === 'claude-code') createOnly('CLAUDE.md','@AGENTS.md\n');
    else if (value !== 'codex' && value !== 'orca') fail('Unsupported target');
    generate(c); architecture(c);
    console.log('Manual integration guide: .ai-engineering/integrations/' + value + '/README.md');
  } else if (command === 'validate') validate(c);
  else if (command === 'sync') {
    if (action) {
      if (action !== '--ref' || !value || !/^[a-f0-9]{40}$/.test(value) || rest.length) fail('Expected --ref followed by a full commit SHA');
      if (git(['status','--porcelain'],framework)) fail('Framework has local changes');
      git(['fetch','origin'],framework); git(['checkout','--detach',value],framework);
    }
    if(action==='--ref') git(['add','--','.ai-engineering']);
    generate(c); validate(c);
  } else if (command === 'outdated') {
    const local = git(['rev-parse','HEAD'],framework);
    const remote = git(['ls-remote',repository,'refs/heads/main']).split(/\s+/)[0];
    console.log(JSON.stringify({local,remote,different:local!==remote},null,2));
  } else fail('Unknown command; use --help');
}
try { main(process.argv.slice(2)); } catch (error) { console.error(error instanceof Error ? error.message : String(error)); process.exitCode=1; }

