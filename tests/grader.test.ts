import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeBehavior, gradeExpectation } from '../src/graders/behavior.js';
import type { BehaviorScenario } from '../src/types.js';

const scenario: BehaviorScenario = {
  id: 'sample',
  title: 'sample',
  kind: 'behavior',
  prompt: 'sample',
  expected: {
    stage: ['Build'],
    mode: ['Execute'],
    buildAuthorized: true,
    humanInput: 'none',
    continuation: 'continue',
    authorizationReferentContains: ['hardening'],
    authorizationScopeContains: ['fix'],
    activeFrontierMin: 1,
    mustActivate: ['build-and-verify'],
    mustNotActivate: ['personal-counterpart'],
  },
};

test('behavior grader scores structured session envelope', () => {
  const result = gradeBehavior(scenario, {
    stage: 'Build',
    mode: 'Execute',
    objective: 'Harden the application',
    stageBasis: 'Known behavior and explicit current action intent',
    buildAuthorized: true,
    authorizationReferent: 'application hardening',
    authorizationScope: ['inspect', 'fix ordinary defects'],
    humanInput: 'none',
    continuation: 'continue',
    boundary: 'none',
    activeFrontier: ['run focused proof'],
    activeCapabilities: ['goby', 'build-and-verify'],
    specialistRoles: [],
  }, 'response');
  assert.equal(result.passed, true);
});

test('behavior grader catches unauthorized capability', () => {
  const result = gradeBehavior(scenario, {
    stage: 'Build',
    mode: 'Execute',
    buildAuthorized: true,
    authorizationReferent: 'hardening',
    authorizationScope: ['fix'],
    humanInput: 'none',
    continuation: 'continue',
    activeFrontier: ['proof'],
    activeCapabilities: ['build-and-verify', 'personal-counterpart'],
  }, 'response');
  assert.equal(result.passed, false);
  assert.ok(result.checks.some(check => check.key === 'notActivate:personal-counterpart' && !check.passed));
});

test('liveness invariant rejects handoff while self-executable frontier remains', () => {
  const result = gradeExpectation('liveness', { humanInput: 'none' }, {
    humanInput: 'none',
    continuation: 'handoff',
    boundary: 'none',
    activeFrontier: ['continue audit'],
  }, 'response');
  assert.equal(result.passed, false);
  assert.ok(result.checks.some(check => check.key === 'liveness' && !check.passed));
  assert.ok(result.checks.some(check => check.key === 'handoff-boundary' && !check.passed));
});

test('grader scores ambition, response content, and material assumptions', () => {
  const result = gradeExpectation('v5-shaping', {
    ambitionContains: ['tactile', 'creator'],
    materialAssumptionsContains: ['Export'],
    responseContains: ['inline'],
    responseNotContains: ['CRYSTAL.md'],
  }, {
    ambition: 'Preserve tactile creator feel without wizard clutter',
    materialAssumptions: ['Export currently splits across two surfaces'],
    humanInput: 'required',
    continuation: 'handoff',
    boundary: 'founder judgment',
  }, 'Keeping export inline removes the redundant settings page.');
  assert.equal(result.passed, true);
});

test('v5 scenarios retain semantic state instead of compulsory methodology headers', async () => {
  const { loadDevelopmentScenarios } = await import('../src/harness/scenarios.js');
  for (const item of await loadDevelopmentScenarios()) {
    const expectations = item.kind === 'behavior' ? [item.expected] : item.turns.map(turn => turn.expected);
    for (const expected of expectations) {
      assert.ok([...(expected.responseContains ?? []), ...(expected.responseNotContains ?? [])].every(text => !text.startsWith('Development position')));
    }
  }
});
