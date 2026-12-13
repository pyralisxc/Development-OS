import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { skillsRoot } from '../src/harness/paths.js';
import { loadSkillCatalog, loadSkillCatalogText, loadSkillInstructions } from '../src/harness/skills.js';
import { activationInstructions, behaviorInstructions, productiveInstructions } from '../src/harness/prompt.js';

test('v5 catalog exposes the 4 lean skills and keeps metadata separate from full bodies', async () => {
  const catalog = await loadSkillCatalog();
  assert.deepEqual(
    catalog.map(item => item.name),
    ['development-os', 'personal-profile', 'shape-and-crystallize', 'lean-execution'],
  );

  const metadata = activationInstructions(await loadSkillCatalogText());
  assert.doesNotMatch(metadata, /## Core operating rules/);

  const bodies = await loadSkillInstructions(false);
  const full = await loadSkillInstructions(true);
  assert.match(bodies, /===== SKILL: development-os =====/);
  assert.match(bodies, /===== SKILL: personal-profile =====/);
  assert.match(bodies, /===== SKILL: shape-and-crystallize =====/);
  assert.match(bodies, /===== SKILL: lean-execution =====/);
  assert.doesNotMatch(bodies, /===== REFERENCE:/);

  assert.match(full, /===== REFERENCE: personal-profile\/profile-template\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/experience\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/growth-marketing\.md =====/);
  assert.match(full, /===== REFERENCE: shape-and-crystallize\/architecture-risk\.md =====/);

  assert.match(behaviorInstructions(full), /intentionally preloaded methodology regression, not an installed-host activation test/);
  assert.match(productiveInstructions(full), /not an installed-host activation test/);
});

test('progressive-disclosure local reference links resolve inside their packaged skill', async () => {
  for (const skill of await loadSkillCatalog()) {
    const body = await fs.readFile(path.join(skillsRoot, skill.name, 'SKILL.md'), 'utf8');
    for (const match of body.matchAll(/\]\((references\/[^)#]+)(?:#[^)]*)?\)/g)) {
      const absolute = path.resolve(skillsRoot, skill.name, match[1]);
      assert.ok(absolute.startsWith(path.resolve(skillsRoot, skill.name) + path.sep));
      assert.ok((await fs.stat(absolute)).isFile());
    }
  }
});
