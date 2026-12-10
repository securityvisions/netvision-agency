#!/usr/bin/env node
/**
 * Brand guard — fails the build when a legacy brand token survives in tracked source.
 *
 * The studio is called Novelle. This script is the mechanical half of "we changed it
 * everywhere": it scans every tracked file (git's view, so build output and ignored
 * scratch never count) for the old Latin name and the old Persian name, and exits 1
 * with a file:line list.
 *
 * Dependency-free on purpose: Node ESM + git, nothing to install, matching the
 * plain-ESM style already used by the repo's build-time scripts.
 *
 * Usage:
 *   node scripts/check-brand.mjs            # scan tracked files
 *   node scripts/check-brand.mjs --verbose  # also print the scanned-file count per skip
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { LEGACY_LATIN, LEGACY_PERSIAN } from './brand-tokens.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Paths that are build output, dependencies, or generated — never brand surface.
 * `scripts/brand-tokens.mjs` defines the patterns and therefore has to contain the old
 * names; it is the only source file exempted, and it renders nothing.
 */
const EXCLUDED_PATH = [
  /^dist\//,
  /^node_modules\//,
  /^\.git\//,
  /\.tsbuildinfo$/,
  /^package-lock\.json$/,
  /^scripts\/brand-tokens\.mjs$/,
];

/**
 * Deliberate survivors. Each entry is an exact literal that is stripped from a line
 * before it is tested, so it can never whitelist a whole file or a loose pattern.
 *
 * `netvision-lang` is the legacy localStorage key that App.tsx still *reads* (it is
 * never written any more) so that a visitor who chose English before the rename is
 * not silently reset to Persian. Keeping an old key readable is the point of the
 * migration, so the key name itself must stay in the source.
 */
const ALLOWED_LITERALS = [
  {
    literal: 'netvision-lang',
    reason:
      'Legacy localStorage key, read-only fallback in src/App.tsx getInitialLang() so returning visitors keep their language preference after the rename.',
  },
];

function listTrackedFiles() {
  let out;
  try {
    out = execFileSync('git', ['ls-files', '-z'], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (error) {
    console.error('brand guard: could not read tracked files via `git ls-files`.');
    console.error(`  ${error instanceof Error ? error.message : String(error)}`);
    console.error('  This guard must run inside a git checkout.');
    process.exit(2);
  }
  return out.split('\0').filter(Boolean);
}

function stripAllowedLiterals(line) {
  let scrubbed = line;
  for (const { literal } of ALLOWED_LITERALS) {
    if (scrubbed.includes(literal)) {
      scrubbed = scrubbed.split(literal).join('');
    }
  }
  return scrubbed;
}

const verbose = process.argv.includes('--verbose');
const findings = [];
let scanned = 0;

for (const relativePath of listTrackedFiles()) {
  if (EXCLUDED_PATH.some((pattern) => pattern.test(relativePath))) continue;

  const absolutePath = path.join(REPO_ROOT, relativePath);

  let buffer;
  try {
    buffer = readFileSync(absolutePath);
  } catch {
    // A tracked-but-missing file (sparse checkout, deleted mid-run) is not a brand
    // finding; leave it to git's own status to complain.
    continue;
  }

  // Binary assets (fonts, images) carry no readable brand surface.
  if (buffer.includes(0)) continue;

  const content = buffer.toString('utf8');
  if (!LEGACY_LATIN.test(content) && !LEGACY_PERSIAN.test(content)) {
    scanned += 1;
    continue;
  }

  scanned += 1;
  const lines = content.split(/\r?\n/);
  lines.forEach((line, index) => {
    const candidate = stripAllowedLiterals(line);
    if (LEGACY_LATIN.test(candidate) || LEGACY_PERSIAN.test(candidate)) {
      findings.push({
        path: relativePath,
        line: index + 1,
        text: line.trim(),
      });
    }
  });
}

if (verbose) {
  console.log(`brand guard: scanned ${scanned} tracked files`);
  for (const { literal, reason } of ALLOWED_LITERALS) {
    console.log(`  allowed: ${literal} — ${reason}`);
  }
}

if (findings.length > 0) {
  console.error(`brand guard: ${findings.length} legacy brand token(s) found.`);
  console.error('The studio is "Novelle" / "نوول". Replace the legacy name:');
  console.error('');
  for (const finding of findings) {
    console.error(`  ${finding.path}:${finding.line}: ${finding.text}`);
  }
  console.error('');
  process.exit(1);
}

console.log(`brand guard: clean — no legacy brand tokens in ${scanned} tracked files.`);
