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

test('claude-directory subfolder mirrors skills/ cleanly and satisfies Claude Community Directory rules', async () => {
  const claudeRoot = path.join(repoRoot, 'claude-directory');
  const allowedExts = new Set(['.md', '.json', '.yaml', '.yml', '.txt']);
  let totalBytes = 0;

  async function walk(dir: string): Promise<string[]> {
    const out: string[] = [];
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(claudeRoot, full).split(path.sep).join('/');
      if (entry.isDirectory()) {
        assert.notEqual(entry.name, 'hooks', 'claude-directory must not contain hooks/');
        assert.notEqual(entry.name, 'rules', 'claude-directory must not contain rules/');
        assert.notEqual(entry.name, 'node_modules', 'claude-directory must not contain node_modules/');
        out.push(...await walk(full));
      } else {
        const lower = entry.name.toLowerCase();
        assert.notEqual(lower, 'package.json', 'claude-directory must not contain package.json');
        assert.notEqual(lower, 'package-lock.json', 'claude-directory must not contain package-lock.json');
        assert.notEqual(lower, 'hooks.json', 'claude-directory must not contain hooks.json');
        assert.notEqual(lower, 'agents.md', 'claude-directory must not contain AGENTS.md');
        assert.notEqual(lower, 'claude.md', 'claude-directory must not contain CLAUDE.md');
        assert.notEqual(rel, 'plugin.json', 'claude-directory must not contain root plugin.json');
        const ext = path.extname(lower);
        assert.ok(entry.name === 'LICENSE' || allowedExts.has(ext), `disallowed file in claude-directory: ${rel}`);
        const buf = await fs.readFile(full);
        totalBytes += buf.byteLength;
        assert.ok(!buf.includes(0), `NUL byte found in ${rel}`);
        assert.ok(!buf.toString('utf8').startsWith('#!'), `shebang found in ${rel}`);
        out.push(rel);
      }
    }
    return out;
  }

  const claudeFiles = await walk(claudeRoot);
  assert.ok(claudeFiles.includes('.claude-plugin/plugin.json'));
  assert.ok(claudeFiles.includes('README.md'));
  assert.ok(claudeFiles.includes('LICENSE'));
  assert.ok(totalBytes <= 500 * 1024, `claude-directory non-image files must stay <= 500 KiB, got ${totalBytes}`);

  // Verify exact byte-for-byte mirror between skills/ and claude-directory/skills/
  async function listSkillFiles(base: string): Promise<string[]> {
    const out: string[] = [];
    for (const entry of await fs.readdir(base, { withFileTypes: true })) {
      const full = path.join(base, entry.name);
      if (entry.isDirectory()) out.push(...await listSkillFiles(full));
      else out.push(path.relative(skillsRoot, full));
    }
    return out.sort();
  }
  const canonicalFiles = await listSkillFiles(skillsRoot);
  const mirroredFiles: string[] = [];
  async function listMirrored(base: string): Promise<void> {
    for (const entry of await fs.readdir(base, { withFileTypes: true })) {
      const full = path.join(base, entry.name);
      if (entry.isDirectory()) await listMirrored(full);
      else mirroredFiles.push(path.relative(path.join(claudeRoot, 'skills'), full));
    }
  }
  await listMirrored(path.join(claudeRoot, 'skills'));
  mirroredFiles.sort();
  assert.deepEqual(mirroredFiles, canonicalFiles, 'claude-directory/skills/ must match root skills/ file list');

  for (const rel of canonicalFiles) {
    const a = await fs.readFile(path.join(skillsRoot, rel));
    const b = await fs.readFile(path.join(claudeRoot, 'skills', rel));
    assert.ok(a.equals(b), `claude-directory/skills/${rel} drifted from root skills/${rel}`);
  }
});

