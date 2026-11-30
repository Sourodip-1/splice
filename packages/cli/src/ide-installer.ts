import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import type { ResolvedMarketplaceArtifact } from './marketplace.js';

export type IdeKey =
  | 'cursor-project'
  | 'cursor-global'
  | 'claude-desktop'
  | 'antigravity'
  | 'windsurf'
  | 'vscode'
  | 'claude-code'
  | 'print';

interface IdeTarget {
  key: IdeKey;
  label: string;
  configPath: string;
  rootKey: 'mcpServers' | 'servers';
  includeTypeStdio?: boolean;
}

function getClaudeDesktopConfigPath(): string {
  const home = os.homedir();
  if (process.platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json');
  }
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
    return path.join(appData, 'Claude', 'claude_desktop_config.json');
  }
  return path.join(home, '.config', 'Claude', 'claude_desktop_config.json');
}

function getAntigravityConfigPath(): string {
  const home = os.homedir();
  const modernDir = path.join(home, '.gemini', 'config');
  const legacyDir = path.join(home, '.gemini', 'antigravity');
  if (fsSync.existsSync(modernDir) || !fsSync.existsSync(legacyDir)) {
    return path.join(modernDir, 'mcp_config.json');
  }
  return path.join(legacyDir, 'mcp_config.json');
}

export function getIdeTargets(cwd = process.cwd()): IdeTarget[] {
  const home = os.homedir();
  const agyPath = getAntigravityConfigPath();
  return [
    {
      key: 'cursor-project',
      label: 'Cursor (project .cursor/mcp.json)',
      configPath: path.join(cwd, '.cursor', 'mcp.json'),
      rootKey: 'mcpServers',
    },
    {
      key: 'cursor-global',
      label: 'Cursor (global ~/.cursor/mcp.json)',
      configPath: path.join(home, '.cursor', 'mcp.json'),
      rootKey: 'mcpServers',
    },
    {
      key: 'claude-desktop',
      label: 'Claude Desktop',
      configPath: getClaudeDesktopConfigPath(),
      rootKey: 'mcpServers',
    },
    {
      key: 'antigravity',
      label: `Antigravity (${agyPath})`,
      configPath: agyPath,
      rootKey: 'mcpServers',
    },
    {
      key: 'windsurf',
      label: 'Windsurf (~/.codeium/windsurf/mcp_config.json)',
      configPath: path.join(home, '.codeium', 'windsurf', 'mcp_config.json'),
      rootKey: 'mcpServers',
    },
    {
      key: 'vscode',
      label: 'VS Code (.vscode/mcp.json)',
      configPath: path.join(cwd, '.vscode', 'mcp.json'),
      rootKey: 'servers',
      includeTypeStdio: true,
    },
    {
      key: 'claude-code',
      label: 'Claude Code (.mcp.json)',
      configPath: path.join(cwd, '.mcp.json'),
      rootKey: 'mcpServers',
    },
  ];
}

function askQuestion(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => resolve(answer.trim()));
  });
}

export function buildServerEntry(
  artifact: ResolvedMarketplaceArtifact,
  includeTypeStdio = false,
  customEnv?: Record<string, string>
) {
  const envBlock =
    artifact.requiredEnv.length > 0
      ? Object.fromEntries(
          artifact.requiredEnv.map((k) => [k, customEnv?.[k] || `\${${k}}`])
        )
      : undefined;
  return {
    ...(includeTypeStdio ? { type: 'stdio' } : {}),
    command: process.platform === 'win32' ? 'npx.cmd' : 'npx',
    args: ['-y', '@splice-mcp/splice', 'run', artifact.slug],
    ...(envBlock ? { env: envBlock } : {}),
  };
}

export async function mergeIntoIdeConfig(
  target: IdeTarget,
  artifact: ResolvedMarketplaceArtifact,
  mode: 'merge' | 'overwrite' = 'merge',
  customEnv?: Record<string, string>
): Promise<{ status: 'added' | 'updated' | 'merged'; configPath: string }> {
  let existing: Record<string, any> = {};
  try {
    const raw = await fs.readFile(target.configPath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    // File does not exist yet or is empty; start fresh
  }

  const rootObj: Record<string, any> =
    existing[target.rootKey] && typeof existing[target.rootKey] === 'object'
      ? { ...existing[target.rootKey] }
      : {};

  const newEntry = buildServerEntry(artifact, target.includeTypeStdio, customEnv);
  const hadEntry = Boolean(rootObj[artifact.slug]);

  if (hadEntry && mode === 'merge') {
    const prevEntry = rootObj[artifact.slug];
    const mergedEnv =
      newEntry.env || prevEntry.env
        ? { ...(prevEntry.env || {}), ...(newEntry.env || {}) }
        : undefined;
    // Keep existing real values unless overridden by newly entered customEnv values
    if (mergedEnv && prevEntry.env) {
      for (const [k, v] of Object.entries(prevEntry.env)) {
        if (!customEnv?.[k] && typeof v === 'string' && v && !v.startsWith('${')) {
          mergedEnv[k] = v;
        }
      }
    }
    rootObj[artifact.slug] = {
      ...prevEntry,
      ...newEntry,
      ...(mergedEnv ? { env: mergedEnv } : {}),
    };
  } else {
    rootObj[artifact.slug] = newEntry;
  }

  const nextConfig = {
    ...existing,
    [target.rootKey]: rootObj,
  };

  await fs.mkdir(path.dirname(target.configPath), { recursive: true });
  await fs.writeFile(target.configPath, JSON.stringify(nextConfig, null, 2) + '\n', 'utf-8');

  return {
    status: !hadEntry ? 'added' : mode === 'overwrite' ? 'updated' : 'merged',
    configPath: target.configPath,
  };
}

export async function installArtifactInteractive(
  artifact: ResolvedMarketplaceArtifact,
  presetClient?: string
): Promise<void> {
  const targets = getIdeTargets();

  if (presetClient) {
    const normalized = presetClient.toLowerCase();
    const matched = targets.find(
      (t) =>
        t.key === normalized ||
        t.key.startsWith(normalized) ||
        (normalized === 'claude' && t.key === 'claude-desktop') ||
        (normalized === 'cursor' && t.key === 'cursor-project')
    );

    if (matched) {
      const res = await mergeIntoIdeConfig(matched, artifact, 'merge');
      console.log(`\n✅ ${res.status === 'added' ? 'Added' : 'Updated'} "${artifact.slug}" in ${res.configPath}`);
      if (artifact.requiredEnv.length > 0) {
        console.log(`🔑 Set required keys in ${res.configPath} or .env: ${artifact.requiredEnv.join(', ')}\n`);
      }
      return;
    }
  }

  if (!process.stdin.isTTY) {
    const entry = buildServerEntry(artifact);
    console.log(JSON.stringify({ mcpServers: { [artifact.slug]: entry } }, null, 2));
    return;
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log(`\nSelect your IDE / AI Agent to install "${artifact.title}":\n`);
    targets.forEach((t, idx) => {
      console.log(`  ${idx + 1}. ${t.label}`);
    });
    console.log(`  ${targets.length + 1}. Print JSON only (do not write file)\n`);

    const choiceRaw = await askQuestion(rl, `Enter choice (1-${targets.length + 1}) [1]: `);
    const choiceNum = choiceRaw ? parseInt(choiceRaw, 10) : 1;

    if (isNaN(choiceNum) || choiceNum < 1 || choiceNum > targets.length + 1) {
      console.log('\n❌ Invalid selection. Cancelled.\n');
      return;
    }

    if (choiceNum === targets.length + 1) {
      const entry = buildServerEntry(artifact);
      console.log('\nPaste into your MCP config:\n');
      console.log(JSON.stringify({ mcpServers: { [artifact.slug]: entry } }, null, 2));
      console.log('');
      return;
    }

    const chosen = targets[choiceNum - 1];

    // Check if entry already exists so user can choose Smart Merge vs Overwrite
    let mode: 'merge' | 'overwrite' = 'merge';
    try {
      const raw = await fs.readFile(chosen.configPath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed?.[chosen.rootKey]?.[artifact.slug]) {
        const action = (
          await askQuestion(
            rl,
            `\n"${artifact.slug}" already exists in ${chosen.configPath}.\n[A]ppend / smart merge (preserve existing env), [O]verwrite, or [C]ancel? (A/o/c) [A]: `
          )
        ).toLowerCase();
        if (action === 'c' || action === 'cancel') {
          console.log('Cancelled.\n');
          return;
        }
        mode = action === 'o' || action === 'overwrite' ? 'overwrite' : 'merge';
      }
    } catch {
      // File doesn't exist yet; will create & write
    }

    // Prompt optionally for required environment variables (with Enter to skip)
    const customEnv: Record<string, string> = {};
    if (artifact.requiredEnv.length > 0) {
      console.log(
        `\n🔑 Configure API keys for "${artifact.slug}" (paste key directly without \${}, or press Enter to skip):`
      );
      for (const envKey of artifact.requiredEnv) {
        const existingFromEnv = process.env[envKey];
        const hint = existingFromEnv ? ' [Enter to use current env or paste new]' : ' [Enter to skip]';
        const entered = await askQuestion(rl, `  • ${envKey}${hint}: `);
        if (entered) {
          // Strip accidental ${...} wrapper if pasted
          const unwrapped =
            entered.startsWith('${') && entered.endsWith('}')
              ? entered.slice(2, -1).trim()
              : entered;
          if (unwrapped) {
            customEnv[envKey] = unwrapped;
          }
        } else if (existingFromEnv) {
          customEnv[envKey] = existingFromEnv;
        }
      }
    }

    const res = await mergeIntoIdeConfig(chosen, artifact, mode, customEnv);
    console.log(
      `\n✅ ${res.status === 'added' ? 'Added' : res.status === 'updated' ? 'Overwrote' : 'Smart-merged'} "${artifact.slug}" in ${res.configPath}`
    );
    const unconfigured = artifact.requiredEnv.filter((k) => !customEnv[k]);
    if (unconfigured.length > 0) {
      console.log(
        `🔑 Still skipped (using \${...} placeholder): ${unconfigured.join(', ')}\n   Replace "\${KEY}" with your literal key (without \${}) in ${res.configPath} before live calls.`
      );
    } else if (artifact.requiredEnv.length > 0) {
      console.log(`🔒 Stored literal credentials for: ${artifact.requiredEnv.join(', ')}`);
    }
    console.log('');
  } finally {
    rl.close();
  }
}

