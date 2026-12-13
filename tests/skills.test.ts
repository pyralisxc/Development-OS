import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { repoRoot, skillsRoot } from '../src/harness/paths.js';
import { loadSkillCatalog, loadSkillCatalogText, loadSkillInstructions } from '../src/harness/skills.js';
import { activationInstructions, behaviorInstructions, productiveInstructions } from '../src/harness/prompt.js';

test('Goby catalog exposes the 4 lean skills and keeps metadata separate from full bodies', async () => {
  const catalog = await loadSkillCatalog();
  assert.deepEqual(
    catalog.map(item => item.name),
    ['goby', 'personal-counterpart', 'shape-and-crystallize', 'build-and-verify'],
  );

  const metadata = activationInstructions(await loadSkillCatalogText());
  assert.doesNotMatch(metadata, /## Stages/);

  const bodies = await loadSkillInstructions(false);
  const full = await loadSkillInstructions(true);
  assert.match(bodies, /===== SKILL: goby =====/);
  assert.match(bodies, /===== SKILL: personal-counterpart =====/);
  assert.match(bodies, /===== SKILL: shape-and-crystallize =====/);
  assert.match(bodies, /===== SKILL: build-and-verify =====/);
  assert.doesNotMatch(bodies, /===== REFERENCE:/);

  assert.match(full, /===== REFERENCE: goby\/audit\.md =====/);
  assert.match(full, /===== REFERENCE: goby\/handoffs\.md =====/);
  assert.match(full, /===== REFERENCE: goby\/multi-agent\.md =====/);
  assert.match(full, /===== REFERENCE: goby\/receipts\.md =====/);
  assert.match(full, /===== REFERENCE: personal-counterpart\/profile-template\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/experience\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/growth-marketing\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/architecture-risk\.md =====/);
  assert.match(full, /===== REFERENCE: build-and-verify\/testing\.md =====/);

  assert.match(behaviorInstructions(full), /intentionally preloaded methodology regression, not an installed-host activation test/);
  assert.match(productiveInstructions(full), /not an installed-host activation test/);
});

test('goby spine stays lean and progressive-disclosure links resolve inside their packaged skill', async () => {
  const spineText = await fs.readFile(path.join(skillsRoot, 'goby', 'SKILL.md'), 'utf8');
  assert.ok(Buffer.byteLength(spineText, 'utf8') <= 6144, `goby/SKILL.md must stay <= 6.0 KB, got ${Buffer.byteLength(spineText, 'utf8')} bytes`);
  const buildVerifyText = await fs.readFile(path.join(skillsRoot, 'build-and-verify', 'SKILL.md'), 'utf8');
  assert.ok(Buffer.byteLength(buildVerifyText, 'utf8') <= 7680, `build-and-verify/SKILL.md must stay <= 7.5 KB, got ${Buffer.byteLength(buildVerifyText, 'utf8')} bytes`);

  const retiredTerms = [/Rule of Two/i, /Design-First \+ Core Contracts/i, /Loop Breaker/i, /Founder Rescue/i, /Saturation/i, /Cold Outsider/i];
  const routerText = await fs.readFile(path.join(repoRoot, 'rules', 'AGENTS.md'), 'utf8');
  for (const term of retiredTerms) {
    assert.doesNotMatch(routerText, term, `rules/AGENTS.md must not reintroduce retired jargon: ${term}`);
  }

  for (const skill of await loadSkillCatalog()) {
    const body = await fs.readFile(path.join(skillsRoot, skill.name, 'SKILL.md'), 'utf8');
    for (const term of retiredTerms) {
      assert.doesNotMatch(body, term, `${skill.name}/SKILL.md must not reintroduce retired jargon: ${term}`);
    }
    for (const match of body.matchAll(/\]\((references\/[^)#]+)(?:#[^)]*)?\)/g)) {
      const absolute = path.resolve(skillsRoot, skill.name, match[1]);
      assert.ok(absolute.startsWith(path.resolve(skillsRoot, skill.name) + path.sep));
      assert.ok((await fs.stat(absolute)).isFile());
      const refBody = await fs.readFile(absolute, 'utf8');
      for (const term of retiredTerms) {
        assert.doesNotMatch(refBody, term, `${skill.name}/${match[1]} must not reintroduce retired jargon: ${term}`);
      }
    }
  }
});
