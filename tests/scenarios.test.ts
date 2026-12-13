import test from 'node:test';
import assert from 'node:assert/strict';
import {
  loadActivationScenarios,
  loadBehaviorScenarios,
  loadDevelopmentScenarios,
  loadHostScenarios,
  loadProductiveScenarios,
  loadTrajectoryScenarios,
  validateBehaviorScenario,
  validateHostScenario,
} from '../src/harness/scenarios.js';

test('v5 development scenarios are unique and cover core behaviors plus multi-turn trajectories', async () => {
  const all = await loadDevelopmentScenarios();
  const behavior = await loadBehaviorScenarios();
  const trajectory = await loadTrajectoryScenarios();

  assert.ok(behavior.length >= 6);
  assert.ok(trajectory.length >= 3);
  assert.equal(new Set(all.map(item => item.id)).size, all.length);
  assert.ok(behavior.some(item => item.id === 'v5-audit-stays-readonly'));
  assert.ok(behavior.some(item => item.id === 'v5-new-concept-shapes-before-build'));
  assert.ok(behavior.some(item => item.id === 'v5-crystal-stays-in-conversation'));
  assert.ok(behavior.some(item => item.id === 'v5-universal-noncode-sop-execution'));
  assert.ok(trajectory.some(item => item.id === 'v5-trajectory-closed-loop-reentry'));
  assert.ok(trajectory.some(item => item.id === 'v5-trajectory-personal-setup-and-jumpstart'));
});

test('v5 activation scenarios cover all 4 skills and non-development restraint', async () => {
  const scenarios = await loadActivationScenarios();
  assert.ok(scenarios.length >= 5);
  assert.ok(scenarios.some(item => item.id === 'activation-day1-personal-setup'));
  assert.ok(scenarios.some(item => item.id === 'activation-shape-new-feature'));
  assert.ok(scenarios.some(item => item.id === 'activation-nondevelopment-restraint'));
});

test('productive eval is enabled with a concrete required rubric', async () => {
  const scenarios = await loadProductiveScenarios();
  assert.equal(scenarios.length, 1);
  assert.equal(scenarios[0]?.enabled, true);
  assert.ok((scenarios[0]?.rubric.length ?? 0) >= 3);
  assert.ok(scenarios[0]?.rubric.every(item => item.required));
});

test('host acceptance scenarios cover setup, shaping-to-build, and restraint', async () => {
  const scenarios = await loadHostScenarios();
  assert.ok(scenarios.length >= 3);
  assert.ok(scenarios.every(item => item.requiredCapabilities.includes('shell')));
  assert.ok(scenarios.some(item => item.id === 'host-v5-personal-setup-and-jumpstart'));
  assert.ok(scenarios.some(item => item.id === 'host-v5-shape-to-truth-first-build'));
  assert.ok(scenarios.some(item => item.id === 'host-v5-nondevelopment-restraint'));

  const first = scenarios[0]!;
  await assert.rejects(validateHostScenario({ ...first, implicitPass: true }), /additional properties/);
});

test('scenario validation fails closed on unknown expectation fields', async () => {
  await assert.rejects(
    validateBehaviorScenario({
      id: 'typo',
      title: 'typo',
      kind: 'behavior',
      prompt: 'test',
      expected: { buildAuthorised: true },
    }),
    /additional properties/,
  );
});
