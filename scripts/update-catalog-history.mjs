/**
 * Maintains src/data/catalog-history.json — the source for the home page's
 * "trending" (GitHub star growth) and "recently added" sections.
 *
 *   snapshots: star counts per repo, one entry per catalog run (about 8 days kept)
 *   addedAt:   date each catalog entry (content id) first appeared
 *
 * Run after the content build scripts. Vercel clones are shallow, so the
 * history has to live in this file rather than be derived from git at build.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'data', 'catalog-history.json');
const KEEP_DAYS = 8;

const readJson = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));
const skills = readJson('skills.json');
const mcp = readJson('mcp.json');

const history = existsSync(OUT)
  ? JSON.parse(readFileSync(OUT, 'utf8'))
  : { snapshots: [], addedAt: {} };

const date = mcp.generated_at.slice(0, 10);
const stars = {};
for (const { repo, stars: count } of [...skills.skills, ...mcp.servers]) {
  if (repo && count) stars[repo] = count;
}

const snapshots = [...history.snapshots.filter((s) => s.date !== date), { date, stars }]
  .sort((a, b) => a.date.localeCompare(b.date));
const latest = Date.parse(snapshots.at(-1).date);
// Always keep two snapshots so growth can still be computed after a long gap.
history.snapshots = snapshots.filter(
  (s, i) => i >= snapshots.length - 2 || latest - Date.parse(s.date) <= KEEP_DAYS * 86_400_000,
);

const addedAt = {};
for (const collection of ['skills', 'mcp']) {
  for (const file of readdirSync(join(ROOT, 'src', 'content', collection))) {
    if (!file.endsWith('.md')) continue;
    const key = `${collection}/${file.slice(0, -3)}`;
    addedAt[key] = history.addedAt[key] ?? date;
  }
}
history.addedAt = addedAt;

writeFileSync(OUT, JSON.stringify(history) + '\n');
console.log(`✓ catalog-history: ${history.snapshots.length} snapshots, ${Object.keys(addedAt).length} entries`);
