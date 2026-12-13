import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { repoRoot } from '../src/harness/paths.js';

const hookScript = path.join(repoRoot, 'hooks', 'session-start.mjs');

test('session-start hook emits strict Antigravity protojson injectSteps payload', () => {
  const raw = execFileSync(process.execPath, [hookScript], {
    input: JSON.stringify({
      conversationId: 'conv-123',
      hookEventName: 'SessionStart',
      workspacePaths: [repoRoot],
    }),
    env: { ...process.env, CLAUDE_PLUGIN_ROOT: '' },
    encoding: 'utf8',
  });

  const parsed = JSON.parse(raw) as {
    injectSteps?: Array<{ systemMessage?: { systemMessage?: string } }>;
  };
  assert.deepEqual(Object.keys(parsed), ['injectSteps']);
  assert.equal(parsed.injectSteps?.length, 1);
  const message = parsed.injectSteps?.[0]?.systemMessage?.systemMessage ?? '';
  assert.match(message, /`development-os`/);
  assert.match(message, /Run Receipt/);
});

test('session-start hook emits Claude Code SessionStart additionalContext payload', () => {
  const raw = execFileSync(process.execPath, [hookScript], {
    input: JSON.stringify({
      session_id: 'sess-456',
      hook_event_name: 'SessionStart',
      cwd: repoRoot,
    }),
    env: { ...process.env, CLAUDE_PLUGIN_ROOT: repoRoot },
    encoding: 'utf8',
  });

  const parsed = JSON.parse(raw) as {
    hookSpecificOutput?: { hookEventName?: string; additionalContext?: string };
  };
  assert.deepEqual(Object.keys(parsed), ['hookSpecificOutput']);
  assert.equal(parsed.hookSpecificOutput?.hookEventName, 'SessionStart');
  const context = parsed.hookSpecificOutput?.additionalContext ?? '';
  assert.match(context, /`development-os`/);
  assert.match(context, /Run Receipt/);
});
