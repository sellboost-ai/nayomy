import history from '../data/catalog-history.json';
import type { Lang } from '../i18n/utils';
import type { CatalogItem } from './catalog';

const DAY = 86_400_000;
/** Below this, a handful of new stars reads as a huge percentage. */
const MIN_STARS = 500;

const snapshots = history.snapshots as { date: string; stars: Record<string, number | undefined> }[];
const addedAt = history.addedAt as Record<string, string | undefined>;

function formatDay(iso: string, lang: Lang) {
  return new Date(iso).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

/** Fastest-growing repos between the oldest and newest star snapshots. */
export function getTrending(catalog: CatalogItem[], lang: Lang, limit = 10) {
  const from = snapshots[0];
  const to = snapshots[snapshots.length - 1];
  // Star growth belongs to a repo, so it can only be credited to an entry that
  // has the repo to itself — not to one of many skills or rules sharing it.
  const entriesPerRepo: Record<string, number> = {};
  for (const { repo } of catalog) if (repo) entriesPerRepo[repo] = (entriesPerRepo[repo] ?? 0) + 1;
  const items = catalog
    .flatMap((item) => {
      const before = item.repo && from.stars[item.repo];
      const after = item.repo && to.stars[item.repo];
      if (!before || !after || before < MIN_STARS || after <= before || entriesPerRepo[item.repo!] > 1) return [];
      return [{ ...item, growth: (after / before - 1) * 100 }];
    })
    .sort((a, b) => b.growth - a.growth)
    .slice(0, limit)
    .map((item) => {
      const n = item.growth.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US', {
        maximumFractionDigits: item.growth < 10 ? 1 : 0,
      });
      return { ...item, growthLabel: lang === 'tr' ? `%${n}` : `${n}%` };
    });

  return {
    items,
    /** True only when the numbers really describe the past week. */
    isThisWeek:
      Date.parse(to.date) - Date.parse(from.date) <= 8 * DAY && Date.now() - Date.parse(to.date) <= 3 * DAY,
    period: `${formatDay(from.date, lang)} – ${formatDay(to.date, lang)}`,
  };
}

/** Newest catalog entries, at most two per repo so one bulk import can't fill the strip. */
export function getRecentlyAdded(catalog: CatalogItem[], lang: Lang, limit = 8) {
  const perRepo: Record<string, number> = {};
  const items = catalog
    .filter((item) => addedAt[item.key])
    .sort((a, b) => addedAt[b.key]!.localeCompare(addedAt[a.key]!) || b.stars - a.stars)
    .filter((item) => (perRepo[item.repo!] = (perRepo[item.repo!] ?? 0) + 1) <= 2)
    .slice(0, limit);
  const newest = items.length ? addedAt[items[0].key]! : '';
  return {
    items,
    isToday: newest !== '' && Date.now() - Date.parse(newest) < DAY,
    newest: newest && formatDay(newest, lang),
  };
}
