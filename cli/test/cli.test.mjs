import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../dist/index.js',import.meta.url));
test('help works',()=>assert.equal(spawnSync(process.execPath,[cli,'--help']).status,0));
test('profile selection preserves project instructions and validates',()=>{
 const cwd=mkdtempSync(join(tmpdir(),'agentctl-'));
 try {
  const init = spawnSync('git',['init'],{cwd,encoding:'utf8'});
  assert.equal(init.status,0,init.stderr);
  mkdirSync(join(cwd,'.ai-engineering','profiles'),{recursive:true});
  writeFileSync(join(cwd,'.ai-engineering','AGENTS.md'),'framework');
  writeFileSync(join(cwd,'.ai-engineering','profiles','test-profile.md'),'profile');
  writeFileSync(join(cwd,'.agentctl.json'),JSON.stringify({schema:1,profiles:[],skills:[]}));
  writeFileSync(join(cwd,'AGENTS.md'),'Existing rules. Read AGENTCTL.md.');
  const run=(...args)=>spawnSync(process.execPath,[cli,...args],{cwd,encoding:'utf8'});
  assert.equal(run('profile','add','test-profile').status,0);
  assert.equal(readFileSync(join(cwd,'AGENTS.md'),'utf8'),'Existing rules. Read AGENTCTL.md.');
  assert.notEqual(run('validate').status,0); // fixture has no registered Git submodule
  assert.match(run('validate').stderr,/Missing gitlink in index/);
  assert.equal(run('architecture','generate').status,0);
  assert.match(readFileSync(join(cwd,'ARCHITECTURE.md'),'utf8'),/To be defined/);
  assert.equal(run('architecture','set','monolith').status,0);
  assert.match(readFileSync(join(cwd,'AGENTCTL.md'),'utf8'),/system\/monolith.md/);
  assert.match(readFileSync(join(cwd,'ARCHITECTURE.md'),'utf8'),/To be defined/);
  assert.notEqual(run('profile','add','../escape').status,0);
 } finally {rmSync(cwd,{recursive:true,force:true});}
});

