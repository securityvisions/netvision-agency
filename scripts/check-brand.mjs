#!/usr/bin/env node
/**
 * Brand guard — fails the build when a legacy brand token survives.
 *
 * The studio is called Novelle. This script is the mechanical half of "we changed it
 * everywhere": it scans every tracked file, plus the brand artifacts that git does not
 * track yet (`brand-book/`, `public/brand/`), for the old Latin name and the old
 * Persian name, and exits 1 with a file:line list.
 *
 * Dependency-free on purpose: Node ESM + git, nothing to install, matching the
 * plain-ESM style already used by the repo's build-time scripts.
 *
 * Usage:
 *   node scripts/check-brand.mjs            # scan tracked files + brand artifacts
 *   node scripts/check-brand.mjs --verbose  # also print the file count per source
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { hasLegacyBrandToken } from './brand-tokens.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * The one tracked source file exempted: `scripts/brand-tokens.mjs` defines the legacy
 * patterns and therefore has to contain the old names. It renders nothing, so it
 * cannot leak into the site. Everything else `git ls-files` returns is brand surface —
 * `git ls-files` never lists `node_modules/`, `dist/`, `.git/` or ignored build output,
 * so those never need a pattern here.
 */
const EXCLUDED_PATH = [
  /^scripts\/brand-tokens\.mjs$/,
  /**
   * `public/CNAME` is infrastructure, not brand surface. It still names the old domain
   * because that is the domain currently pointed at GitHub Pages and issuing a valid
   * certificate; `novelle.ir` is registered but its DNS still resolves to a suspended
   * third-party host, so switching it here would take the site offline. Flip this file
   * and the Pages custom domain together, once `novelle.ir` resolves to Pages (see #6).
   */
  /^public\/CNAME$/,
];

/**
 * Brand artifacts that live outside git's view: the brand book and the exported brand
 * images are local deliverables, not tracked files, so they are walked from disk when
 * they exist. Committing them is not this guard's decision; scanning them is.
 */
const UNTRACKED_BRAND_DIRS = ['brand-book', 'public/brand'];

/**
 * Deliberate survivors. Each entry is an exact literal that is stripped from a line
 * before it is tested, so it can never whitelist a whole file or a loose pattern.
 *
 * `netvision-lang` and `netvision-preloader-seen` are the legacy storage keys the app
 * still *reads* (read-only fallbacks, never written) so a returning visitor is not
 * reset to Persian or made to sit through the preloader twice. Keeping an old key
 * readable is the point of the migration, so the key names must stay in the source.
 */
const ALLOWED_LITERALS = [
  {
    literal: 'netvision-lang',
    reason:
      'Legacy localStorage key, read-only fallback in src/App.tsx getInitialLang() so returning visitors keep their language preference after the rename.',
  },
  {
    literal: 'netvision-preloader-seen',
    reason:
      'Legacy sessionStorage key, read-only fallback in src/components/CinematicPreloader.tsx so returning visitors do not replay the preloader after the rename.',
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

function walkDirectory(absoluteDir) {
  const files = [];
  for (const entry of readdirSync(absoluteDir, { withFileTypes: true })) {
    const absolutePath = path.join(absoluteDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDirectory(absolutePath));
    } else if (entry.isFile()) {
      files.push(absolutePath);
    }
  }
  return files;
}

/** Tracked files plus the local brand artifacts, as repo-relative paths. */
function listFilesToScan() {
  const tracked = listTrackedFiles();
  const untrackedBrand = [];

  for (const dir of UNTRACKED_BRAND_DIRS) {
    const absoluteDir = path.join(REPO_ROOT, dir);
    if (!existsSync(absoluteDir)) continue;
    for (const absolutePath of walkDirectory(absoluteDir)) {
      untrackedBrand.push(path.relative(REPO_ROOT, absolutePath));
    }
  }

  return { tracked, untrackedBrand };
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
const scannedBySource = { tracked: 0, 'brand artifacts': 0 };

const { tracked, untrackedBrand } = listFilesToScan();
const seen = new Set();

for (const { relativePath, source } of [
  ...tracked.map((p) => ({ relativePath: p, source: 'tracked' })),
  ...untrackedBrand.map((p) => ({ relativePath: p, source: 'brand artifacts' })),
]) {
  if (seen.has(relativePath)) continue;
  seen.add(relativePath);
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

  scanned += 1;
  scannedBySource[source] += 1;

  const content = buffer.toString('utf8');
  if (!hasLegacyBrandToken(content)) continue;

  const lines = content.split(/\r?\n/);
  lines.forEach((line, index) => {
    const candidate = stripAllowedLiterals(line);
    if (hasLegacyBrandToken(candidate)) {
      findings.push({
        path: relativePath,
        line: index + 1,
        text: line.trim(),
      });
    }
  });
}

const coverage = `${scanned} files (${scannedBySource.tracked} tracked, ${scannedBySource['brand artifacts']} brand artifacts)`;

if (verbose) {
  console.log(`brand guard: scanned ${coverage}`);
  for (const { literal, reason } of ALLOWED_LITERALS) {
    console.log(`  allowed: ${literal} — ${reason}`);
  }
}

// The brand book PDF cannot be re-exported from this repo: its page text is compressed,
// so this guard only ever sees its uncompressed strings and cannot prove the pages
// inside were renamed. A fresh export still has to happen before the PDF ships.
if (untrackedBrand.some((p) => p.toLowerCase().endsWith('.pdf'))) {
  console.log(
    'brand guard: note — the brand book PDF is scanned as bytes only; re-export it to rename the text inside.',
  );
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

console.log(`brand guard: clean — no legacy brand tokens in ${coverage}.`);
