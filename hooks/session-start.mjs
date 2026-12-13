#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(__dirname, '..');

function readStdin() {
  try {
    return readFileSync(0, 'utf8').trim();
  } catch {
    return '';
  }
}

function loadAnchorText() {
  const spinePath = path.join(pluginRoot, 'rules', 'AGENTS.md');
  try {
    return readFileSync(spinePath, 'utf8').trim();
  } catch {
    return [
      'Development OS is active. For product, design, workflow, marketing, or engineering work, load `development-os` first (`personal-profile` for profile setup/reset, `shape-and-crystallize` before building unsettled work, `lean-execution` when executing authorized changes).',
      'Honor the user\'s Personal Counterpart Run Receipt cadence (default: meaningful checkpoints/completions) with DevOS on top, followed by tools and skills grouped by connector, and Verified vs. Gaps.',
    ].join('\n');
  }
}

const rawInput = readStdin();
let payload = {};
if (rawInput) {
  try {
    payload = JSON.parse(rawInput);
  } catch {
    payload = {};
  }
}

const anchor = loadAnchorText();

// Detect Claude Code vs. Antigravity host hook protocol.
// Antigravity passes camelCase protojson fields (`conversationId`, `hookEventName`, `workspacePaths`)
// and PLUGIN_ROOT; Claude Code passes snake_case fields (`session_id`, `hook_event_name`) and CLAUDE_PLUGIN_ROOT.
const isClaudeCode =
  Boolean(process.env.CLAUDE_PLUGIN_ROOT) ||
  'session_id' in payload ||
  'hook_event_name' in payload ||
  'transcript_path' in payload;

if (isClaudeCode) {
  process.stdout.write(
    `${JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: anchor,
      },
    })}\n`,
  );
} else {
  process.stdout.write(
    `${JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage: anchor,
          },
        },
      ],
    })}\n`,
  );
}
