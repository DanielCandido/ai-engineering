#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync, mkdirSync, realpathSync, lstatSync } from 'node:fs';
import { resolve, join, relative, isAbsolute } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const framework = join(root, '.ai-engineering');
const configPath = join(root, '.agentctl.json');
const repository = 'https://github.com/DanielCandido/ai-engineering.git';
type Selection = { name: string; path: string };
type Config = { schema: 1; profiles: Selection[]; skills: string[] };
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
    '\n\nSelect only relevant instructions. Preserve approval gates.\n';
}
function generate(c: Config): void {
  const path = safePath('AGENTCTL.md');
  if (existsSync(path) && !readFileSync(path,'utf8').startsWith('# Agentctl managed instructions\n')) fail('AGENTCTL.md is not managed by agentctl');
  writeFileSync(path, render(c));
  createOnly('AGENTS.md', '# Project instructions\n\nRead AGENTCTL.md and ARCHITECTURE.md when present.\n');
  console.log('Updated AGENTCTL.md; ensure existing AGENTS.md references it.');
}
function validate(c: Config): void {
  requireFramework();
  for (const p of c.profiles) { catalog('profiles',p.name); if (!existsSync(safePath(p.path))) fail('Missing application: ' + p.path); }
  for (const s of c.skills) catalog('skills',s);
  if (!existsSync(safePath('AGENTCTL.md')) || readFileSync(safePath('AGENTCTL.md'),'utf8') !== render(c)) fail('Generated instructions stale; run agentctl sync');
  if (!existsSync(safePath('AGENTS.md')) || !readFileSync(safePath('AGENTS.md'),'utf8').includes('AGENTCTL.md')) fail('Add a reference to AGENTCTL.md in project AGENTS.md');
  console.log('Configuration validation passed');
}
function main(args: string[]): void {
  const [command, action, value, ...rest] = args;
  if (!command || command === '--help' || command === 'help') {
    console.log('agentctl init [--ref SHA] | profile add NAME [--path DIR] | skill add NAME | setup --target codex|claude-code|orca | validate | sync [--ref SHA] | outdated');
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
    if (!existsSync(configPath)) save({schema:1,profiles:[],skills:[]});
    generate(readConfig());
    console.log('Review and commit the submodule revision and generated files.');
    return;
  }
  requireFramework();
  const c = readConfig();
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
    generate(c);
    console.log('Manual integration guide: .ai-engineering/integrations/' + value + '/README.md');
  } else if (command === 'validate') validate(c);
  else if (command === 'sync') {
    if (action) {
      if (action !== '--ref' || !value || !/^[a-f0-9]{40}$/.test(value) || rest.length) fail('Expected --ref followed by a full commit SHA');
      if (git(['status','--porcelain'],framework)) fail('Framework has local changes');
      git(['fetch','origin'],framework); git(['checkout','--detach',value],framework);
    }
    generate(c); validate(c);
  } else if (command === 'outdated') {
    const local = git(['rev-parse','HEAD'],framework);
    const remote = git(['ls-remote',repository,'refs/heads/main']).split(/\s+/)[0];
    console.log(JSON.stringify({local,remote,different:local!==remote},null,2));
  } else fail('Unknown command; use --help');
}
try { main(process.argv.slice(2)); } catch (error) { console.error(error instanceof Error ? error.message : String(error)); process.exitCode=1; }

