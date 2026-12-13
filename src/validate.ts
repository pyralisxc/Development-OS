import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { repoRoot, skillsRoot } from './harness/paths.js';
import { loadActivationScenarios, loadBehaviorScenarios, loadDevelopmentScenarios, loadHostScenarios, loadProductiveScenarios, loadTrajectoryScenarios } from './harness/scenarios.js';
import { packageVersion } from './version.js';

const REQUIRED_SKILLS = ['development-os', 'personal-profile', 'shape-and-crystallize', 'lean-execution'] as const;
const COMPANION_SKILLS = ['personal-profile', 'shape-and-crystallize', 'lean-execution'] as const;

function frontmatterField(text: string, field: string): string | undefined {
  const lines = text.split(/\r?\n/);
  if (lines[0]?.trim() !== '---') return undefined;
  const prefix = `${field}:`;
  for (let index = 1; index < lines.length; index += 1) {
    const line = lines[index];
    if (line?.trim() === '---') break;
    if (!line?.startsWith(prefix)) continue;
    let value = line.slice(prefix.length).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    return value;
  }
  return undefined;
}

function scenarioHash(values: unknown[]): string {
  return crypto.createHash('sha256').update(JSON.stringify(values)).digest('hex');
}

function squareSvgDimensions(text: string): { width: number; height: number } | null {
  const width = text.match(/\bwidth=["']([0-9]+(?:\.[0-9]+)?)["']/i);
  const height = text.match(/\bheight=["']([0-9]+(?:\.[0-9]+)?)["']/i);
  if (width && height) return { width: Number(width[1]), height: Number(height[1]) };
  const viewBox = text.match(/\bviewBox=["']\s*[-+]?\d+(?:\.\d+)?\s+[-+]?\d+(?:\.\d+)?\s+([0-9]+(?:\.[0-9]+)?)\s+([0-9]+(?:\.[0-9]+)?)\s*["']/i);
  return viewBox ? { width: Number(viewBox[1]), height: Number(viewBox[2]) } : null;
}

async function validateSquareBrandAsset(relativePath: string | undefined, field: string): Promise<void> {
  if (!relativePath) throw new Error(`${field} is required for directory submission`);
  if (!relativePath.startsWith('./assets/')) throw new Error(`${field} must reference ./assets/`);
  const absolute = path.resolve(repoRoot, relativePath);
  const assetsRoot = path.resolve(repoRoot, 'assets');
  if (!absolute.startsWith(`${assetsRoot}${path.sep}`)) throw new Error(`${field} must remain inside assets/`);
  const stat = await fs.stat(absolute).catch(() => null);
  if (!stat?.isFile()) throw new Error(`${field} must reference an existing regular file`);
  if (path.extname(absolute).toLowerCase() !== '.svg') throw new Error(`${field} must use the canonical SVG branding asset`);
  const svg = await fs.readFile(absolute, 'utf8');
  if (!/<svg\b/i.test(svg)) throw new Error(`${field} must contain a valid SVG root`);
  const dimensions = squareSvgDimensions(svg);
  if (!dimensions || dimensions.width !== dimensions.height || dimensions.width < 48) {
    throw new Error(`${field} must reference a square SVG at least 48x48`);
  }
}

export async function validateRepository(): Promise<{ version: string; activationCount: number; behaviorCount: number; trajectoryCount: number; productiveCount: number; hostCount: number; scenarioSetSha256: string }> {
  const dirEntries = await fs.readdir(skillsRoot, { withFileTypes: true });
  const actualSkillDirs = dirEntries
    .filter((entry: { isDirectory(): boolean; name: string }) => entry.isDirectory())
    .map((entry: { name: string }) => entry.name)
    .sort();
  const expectedSkillDirs = [...REQUIRED_SKILLS].sort();
  if (JSON.stringify(actualSkillDirs) !== JSON.stringify(expectedSkillDirs)) {
    throw new Error(`skills/ directories must match canonical v5 suite [${expectedSkillDirs.join(', ')}], found [${actualSkillDirs.join(', ')}]`);
  }

  for (const skill of REQUIRED_SKILLS) {
    const file = path.join(skillsRoot, skill, 'SKILL.md');
    const text = await fs.readFile(file, 'utf8');
    if (frontmatterField(text, 'name') !== skill) {
      throw new Error(`${file}: frontmatter name must be ${skill}`);
    }
    const description = frontmatterField(text, 'description') ?? '';
    if (description.length < 20) {
      throw new Error(`${file}: frontmatter description must clearly specify when to activate ${skill}`);
    }

    // Verify all local reference links resolve inside the skill directory
    const skillRoot = path.resolve(skillsRoot, skill);
    for (const match of text.matchAll(/\]\((references\/[^)#]+)(?:#[^)]*)?\)/g)) {
      const target = path.resolve(skillRoot, match[1]);
      if (!target.startsWith(`${skillRoot}${path.sep}`)) {
        throw new Error(`${file}: reference link escapes skill directory: ${match[1]}`);
      }
      const stat = await fs.stat(target).catch(() => null);
      if (!stat?.isFile()) {
        throw new Error(`${file}: broken reference link: ${match[1]}`);
      }
    }

    // Companion skills must carry the lightweight spine pairing line
    if ((COMPANION_SKILLS as readonly string[]).includes(skill) && !text.includes('`development-os`')) {
      throw new Error(`${file}: companion skill must reference \`development-os\` to prevent split-brain loading`);
    }
  }

  const spineBytes = Buffer.byteLength(await fs.readFile(path.join(skillsRoot, 'development-os', 'SKILL.md'), 'utf8'), 'utf8');
  if (spineBytes > 6144) {
    throw new Error(`skills/development-os/SKILL.md must stay <= 6.0 KB for lean progressive disclosure (found ${spineBytes} bytes)`);
  }
  const leanExecBytes = Buffer.byteLength(await fs.readFile(path.join(skillsRoot, 'lean-execution', 'SKILL.md'), 'utf8'), 'utf8');
  if (leanExecBytes > 7680) {
    throw new Error(`skills/lean-execution/SKILL.md must stay <= 7.5 KB for lean build turns (found ${leanExecBytes} bytes)`);
  }
  for (const refFile of ['audit.md', 'handoffs.md', 'multi-agent.md', 'receipts.md']) {
    const refPath = path.join(skillsRoot, 'development-os', 'references', refFile);
    const exists = await fs.stat(refPath).then((stat: { isFile(): boolean }) => stat.isFile(), () => false);
    if (!exists) throw new Error(`skills/development-os/references/${refFile} is required`);
  }
  const testingRefPath = path.join(skillsRoot, 'lean-execution', 'references', 'testing.md');
  const testingRefExists = await fs.stat(testingRefPath).then((stat: { isFile(): boolean }) => stat.isFile(), () => false);
  if (!testingRefExists) throw new Error('skills/lean-execution/references/testing.md is required');

  const activation = await loadActivationScenarios();
  const development = await loadDevelopmentScenarios();
  const behavior = await loadBehaviorScenarios();
  const trajectory = await loadTrajectoryScenarios();
  const productive = await loadProductiveScenarios();
  const host = await loadHostScenarios();
  const scenarioSetSha256 = scenarioHash([...activation, ...development]);
  const version = await packageVersion();

  const portablePlugin = JSON.parse(await fs.readFile(path.join(repoRoot, 'plugin.json'), 'utf8')) as {
    name?: string;
    version?: string;
    extensions?: {
      'com.openai'?: {
        onboardingSkill?: string;
        interface?: {
          displayName?: string;
          shortDescription?: string;
          websiteURL?: string;
          supportURL?: string;
          privacyPolicyURL?: string;
          termsOfServiceURL?: string;
          composerIcon?: string;
          logo?: string;
        };
      };
    };
  };
  if (portablePlugin.name !== 'development-os') throw new Error('portable plugin name must be development-os');
  if (portablePlugin.version !== version) throw new Error('portable plugin version must match package version');
  const openAiExt = portablePlugin.extensions?.['com.openai'];
  const openAiInterface = openAiExt?.interface;
  await validateSquareBrandAsset(openAiInterface?.composerIcon, 'plugin.json extensions.com.openai.interface.composerIcon');
  await validateSquareBrandAsset(openAiInterface?.logo, 'plugin.json extensions.com.openai.interface.logo');

  const codexPlugin = JSON.parse(await fs.readFile(path.join(repoRoot, '.codex-plugin', 'plugin.json'), 'utf8')) as {
    name?: string;
    version?: string;
    skills?: string;
    onboardingSkill?: string;
    apps?: string;
    mcpServers?: string;
    interface?: {
      displayName?: string;
      shortDescription?: string;
      websiteURL?: string;
      supportURL?: string;
      privacyPolicyURL?: string;
      termsOfServiceURL?: string;
      composerIcon?: string;
      logo?: string;
    };
  };
  if (codexPlugin.name !== 'development-os') throw new Error('ChatGPT/Codex plugin name must be development-os');
  if (codexPlugin.version !== version) throw new Error('ChatGPT/Codex plugin version must match package version');
  if (codexPlugin.skills !== './skills/') throw new Error('Development OS plugin must package canonical ./skills/');
  if (codexPlugin.apps) throw new Error('Development OS plugin must remain lightweight and must not bind external apps');
  if (codexPlugin.mcpServers) throw new Error('Development OS plugin must not embed MCP server declarations');
  if (codexPlugin.interface?.composerIcon !== openAiInterface?.composerIcon || codexPlugin.interface?.logo !== openAiInterface?.logo) {
    throw new Error('OpenAI branding asset paths must match between portable and compatibility manifests');
  }

  for (const [label, iface] of [
    ['plugin.json extensions.com.openai.interface', openAiInterface],
    ['.codex-plugin/plugin.json interface', codexPlugin.interface],
  ] as const) {
    if (!iface?.displayName || iface.displayName.length > 30) {
      throw new Error(`${label}.displayName is required and must be 30 characters or fewer`);
    }
    if (!iface?.shortDescription || iface.shortDescription.length > 30 || iface.shortDescription.includes('\n')) {
      throw new Error(`${label}.shortDescription (subtitle) is required, single-line, and must be 30 characters or fewer`);
    }
    for (const urlField of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL'] as const) {
      const value = iface[urlField];
      if (!value || !value.startsWith('https://')) {
        throw new Error(`${label}.${urlField} is required and must be an HTTPS URL`);
      }
    }
  }
  if (openAiExt?.onboardingSkill) {
    const onboardingTarget = path.resolve(repoRoot, openAiExt.onboardingSkill);
    const onboardingExists = await fs.stat(onboardingTarget).then((stat: { isFile(): boolean }) => stat.isFile(), () => false);
    if (!onboardingExists) throw new Error(`onboardingSkill target not found: ${openAiExt.onboardingSkill}`);
    if (codexPlugin.onboardingSkill !== openAiExt.onboardingSkill) {
      throw new Error('onboardingSkill must match between plugin.json and .codex-plugin/plugin.json');
    }
  }

  const agyPlugin = JSON.parse(await fs.readFile(path.join(repoRoot, '.antigravity-plugin', 'plugin.json'), 'utf8')) as {
    name?: string;
    displayName?: string;
    version?: string;
    description?: string;
    logo?: string;
    suggestedPrompts?: string[];
    license?: string;
  };
  if (agyPlugin.name !== 'development-os') throw new Error('Antigravity plugin name must be development-os');
  if (!agyPlugin.displayName) throw new Error('Antigravity plugin manifest requires displayName');
  if (agyPlugin.version !== version) throw new Error('Antigravity plugin version must match package version');
  if (!agyPlugin.description || agyPlugin.description.length < 20) throw new Error('Antigravity plugin manifest requires description');
  if (!agyPlugin.logo) throw new Error('Antigravity plugin manifest requires logo');
  await validateSquareBrandAsset(agyPlugin.logo.startsWith('./') ? agyPlugin.logo : `./${agyPlugin.logo}`, '.antigravity-plugin/plugin.json logo');
  if (!Array.isArray(agyPlugin.suggestedPrompts) || agyPlugin.suggestedPrompts.length < 1 || agyPlugin.suggestedPrompts.length > 3) {
    throw new Error('Antigravity plugin manifest must declare 1 to 3 suggestedPrompts');
  }
  if (!agyPlugin.license) throw new Error('Antigravity plugin manifest requires license');

  const claudePlugin = JSON.parse(await fs.readFile(path.join(repoRoot, '.claude-plugin', 'plugin.json'), 'utf8')) as {
    name?: string;
    version?: string;
    description?: string;
    license?: string;
  };
  if (claudePlugin.name !== 'development-os') throw new Error('Claude Code plugin name must be development-os');
  if (claudePlugin.version !== version) throw new Error('Claude Code plugin version must match package version');
  if (!claudePlugin.description || claudePlugin.description.length < 20) throw new Error('Claude Code plugin manifest requires description');
  if (!claudePlugin.license) throw new Error('Claude Code plugin manifest requires license');

  const alwaysOnSpine = await fs.readFile(path.join(repoRoot, 'rules', 'AGENTS.md'), 'utf8');
  if (alwaysOnSpine.trim().length < 100 || !alwaysOnSpine.includes('`development-os`')) {
    throw new Error('rules/AGENTS.md must provide the compact always-on Development OS routing spine');
  }

  const agyHooks = JSON.parse(await fs.readFile(path.join(repoRoot, 'hooks.json'), 'utf8')) as Record<string, { SessionStart?: Array<{ command?: string }> }>;
  const agySessionStart = agyHooks['devos-session-start']?.SessionStart;
  if (!Array.isArray(agySessionStart) || agySessionStart.length < 1 || !agySessionStart[0]?.command?.includes('session-start.mjs')) {
    throw new Error('hooks.json must declare a devos-session-start SessionStart handler invoking session-start.mjs');
  }

  const claudeHooks = JSON.parse(await fs.readFile(path.join(repoRoot, 'hooks', 'hooks.json'), 'utf8')) as {
    hooks?: { SessionStart?: Array<{ hooks?: Array<{ command?: string }> }> };
  };
  const claudeSessionStart = claudeHooks.hooks?.SessionStart?.[0]?.hooks?.[0]?.command;
  if (!claudeSessionStart || !claudeSessionStart.includes('session-start.mjs')) {
    throw new Error('hooks/hooks.json must declare a Claude Code SessionStart handler invoking session-start.mjs');
  }

  const hookScriptExists = await fs.stat(path.join(repoRoot, 'hooks', 'session-start.mjs')).then((stat: { isFile(): boolean }) => stat.isFile(), () => false);
  if (!hookScriptExists) throw new Error('hooks/session-start.mjs is required');

  for (const requiredDoc of ['LICENSE', 'PRIVACY.md', 'TERMS.md']) {
    const exists = await fs.stat(path.join(repoRoot, requiredDoc)).then((stat: { isFile(): boolean }) => stat.isFile(), () => false);
    if (!exists) throw new Error(`${requiredDoc} is required for public plugin distribution`);
  }

  for (const filename of ['.app.json', 'mcp.json', '.mcp.json']) {
    const exists = await fs.stat(path.join(repoRoot, filename)).then(() => true, () => false);
    if (exists) throw new Error(`${filename} is outside the lightweight Development OS plugin boundary`);
  }

  const marketplace = JSON.parse(await fs.readFile(path.join(repoRoot, '.agents', 'plugins', 'marketplace.json'), 'utf8')) as {
    plugins?: Array<{ name?: string; source?: { source?: string; path?: string } }>;
  };
  const marketplacePlugin = marketplace.plugins?.find(item => item.name === 'development-os');
  if (!marketplacePlugin) throw new Error('plugin marketplace must include development-os');
  if (marketplacePlugin.source?.source !== 'local' || marketplacePlugin.source.path !== './') {
    throw new Error('Development OS marketplace entry must reference the repository-root plugin package');
  }

  return { version, activationCount: activation.length, behaviorCount: behavior.length, trajectoryCount: trajectory.length, productiveCount: productive.length, hostCount: host.length, scenarioSetSha256 };
}
