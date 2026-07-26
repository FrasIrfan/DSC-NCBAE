#!/usr/bin/env node
/**
 * Convert JPG / JPEG / PNG assets to WebP for faster loads.
 *
 * Usage:
 *   npm run images:webp
 *   npm run images:webp -- --delete-originals
 *   npm run images:webp -- --quality=75 --max-width=1920
 *
 * By default:
 * - Writes .webp next to each source file
 * - Keeps originals
 * - Updates src/ + index.html references to .webp
 * - Leaves favicon PNG path alone (better browser support)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const CODE_DIRS = [path.join(ROOT, 'src'), path.join(ROOT, 'index.html')];

const args = process.argv.slice(2);
const DELETE_ORIGINALS = args.includes('--delete-originals');
const qualityArg = args.find((a) => a.startsWith('--quality='));
const maxWidthArg = args.find((a) => a.startsWith('--max-width='));
const QUALITY = Number(qualityArg?.split('=')[1] || 80);
const MAX_WIDTH = Number(maxWidthArg?.split('=')[1] || 0);

const IMAGE_RE = /\.(jpe?g|png)$/i;
const SKIP_FAVICON_BASENAME = 'dsc-logo.png'; // keep PNG for favicon / apple-touch-icon

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.name === '.DS_Store') continue;
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (IMAGE_RE.test(entry.name)) {
      files.push(full);
    }
  }

  return files;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function convertFile(inputPath) {
  const ext = path.extname(inputPath);
  const outputPath = inputPath.slice(0, -ext.length) + '.webp';
  const inputStat = await fs.stat(inputPath);

  let pipeline = sharp(inputPath).rotate(); // honor EXIF orientation

  if (MAX_WIDTH > 0) {
    const meta = await sharp(inputPath).metadata();
    if (meta.width && meta.width > MAX_WIDTH) {
      pipeline = pipeline.resize({
        width: MAX_WIDTH,
        withoutEnlargement: true,
      });
    }
  }

  // Preserve alpha for PNGs (logos)
  await pipeline
    .webp({
      quality: QUALITY,
      alphaQuality: 90,
      effort: 4,
    })
    .toFile(outputPath);

  const outputStat = await fs.stat(outputPath);
  const saved = inputStat.size - outputStat.size;
  const pct = inputStat.size ? Math.round((saved / inputStat.size) * 100) : 0;

  if (DELETE_ORIGINALS) {
    // Never delete the favicon source PNG
    if (path.basename(inputPath) !== SKIP_FAVICON_BASENAME) {
      await fs.unlink(inputPath);
    }
  }

  return {
    inputPath,
    outputPath,
    before: inputStat.size,
    after: outputStat.size,
    saved,
    pct,
  };
}

async function collectCodeFiles(target) {
  const stat = await fs.stat(target);
  if (stat.isFile()) return [target];

  const entries = await fs.readdir(target, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      files.push(...(await collectCodeFiles(full)));
    } else if (/\.(jsx?|tsx?|html|css|md|json)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function updateReferences() {
  const codeFiles = [];
  for (const target of CODE_DIRS) {
    try {
      codeFiles.push(...(await collectCodeFiles(target)));
    } catch {
      // skip missing paths
    }
  }

  // Rewrite image extensions to .webp (keep favicon PNG in <link rel="icon|apple-touch-icon">)
  const replaceExtInContent = (content) => {
    // Full asset paths (allows spaces in filenames)
    let next = content.replace(
      /(\/assets\/images\/[^"'`)>\n]+?)\.(jpe?g|png)/gi,
      (match, base, _ext, offset, full) => {
        // Don't rewrite favicon / apple-touch-icon link hrefs
        const before = full.slice(Math.max(0, offset - 80), offset);
        if (/rel=["']?(icon|apple-touch-icon)/i.test(before)) return match;
        if (/type=["']image\/png/i.test(before)) return match;
        return `${base}.webp`;
      },
    );

    // Bare collaborator-style filenames: foo.jpg → foo.webp
    next = next.replace(
      /(file:\s*['"])([^'"]+?)\.(jpe?g|png)(['"])/gi,
      '$1$2.webp$4',
    );

    return next;
  };

  let updatedCount = 0;
  for (const file of codeFiles) {
    const original = await fs.readFile(file, 'utf8');
    const next = replaceExtInContent(original);
    if (next !== original) {
      await fs.writeFile(file, next, 'utf8');
      updatedCount += 1;
      console.log(`  updated refs: ${path.relative(ROOT, file)}`);
    }
  }
  return updatedCount;
}

async function main() {
  console.log(`\nWebP converter`);
  console.log(`  source : ${path.relative(ROOT, ASSETS_DIR)}`);
  console.log(`  quality: ${QUALITY}`);
  console.log(`  max-width: ${MAX_WIDTH || 'none'}`);
  console.log(`  delete originals: ${DELETE_ORIGINALS ? 'yes' : 'no'}\n`);

  const images = await walk(ASSETS_DIR);
  if (!images.length) {
    console.log('No JPG/PNG images found.');
    return;
  }

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;

  for (const image of images) {
    try {
      const result = await convertFile(image);
      converted += 1;
      totalBefore += result.before;
      totalAfter += result.after;
      console.log(
        `✓ ${path.relative(ROOT, result.inputPath)} → .webp  (${formatBytes(result.before)} → ${formatBytes(result.after)}, ${result.pct}% smaller)`,
      );
    } catch (err) {
      console.error(`✗ ${path.relative(ROOT, image)}: ${err.message}`);
    }
  }

  console.log('\nUpdating code references…');
  const refs = await updateReferences();

  console.log(`\nDone.`);
  console.log(`  converted : ${converted} files`);
  console.log(`  size      : ${formatBytes(totalBefore)} → ${formatBytes(totalAfter)}`);
  console.log(`  saved     : ${formatBytes(totalBefore - totalAfter)}`);
  console.log(`  files with updated refs: ${refs}`);
  console.log(`\nTip: re-run anytime after adding new images.`);
  console.log(`Favicon keeps dsc-logo.png for broader browser support.\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
