import newsData from '../../news.json';
import type { Lang } from '../i18n/utils';

export const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  tr: { urun: 'Ürün', sirket: 'Şirket', trend: 'Trend' },
  en: { urun: 'Product', sirket: 'Company', trend: 'Trend' },
};

export interface NewsItem {
  id: string;
  slug?: string;
  slug_en?: string;
  title: string;
  summary: string;
  body?: string;
  title_en?: string;
  summary_en?: string;
  body_en?: string;
  category: string;
  relatedLink?: string | null;
  source: string;
  sourceUrl: string;
  pubDate: string;
  /** Only on items approved by hand; everything else is dated by pubDate. */
  publishedAt?: string;
  image?: string;
}

export interface NewsCard {
  title: string;
  summary: string;
  url: string;
  /** Older items have no detail page and link to their source instead. */
  external: boolean;
  source: string;
  category: string;
  /** Optional `image` field on the news.json item; a cover is drawn without it. */
  image?: string;
  minutes?: number;
}

export const hasEnglish = (n: NewsItem) => Boolean(n.slug_en && n.title_en && n.body_en);

/** Published news, newest first. English pages need a full English version. */
export function getNewsItems(lang: Lang): NewsItem[] {
  const time = (n: NewsItem) => new Date(n.publishedAt || n.pubDate).getTime();
  return (newsData.items as NewsItem[])
    .filter((n) => lang === 'tr' || hasEnglish(n))
    .sort((a, b) => time(b) - time(a));
}

/** Detail page of an item, or null for older items that have none. */
export function newsUrl(n: NewsItem, lang: Lang): string | null {
  if (lang === 'tr') return n.slug ? `/tr/haberler/${n.slug}/` : null;
  return n.slug_en ? `/news/${n.slug_en}/` : null;
}

export function formatNewsDate(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul',
  });
}

export function getNews(lang: Lang): NewsCard[] {
  const tr = lang === 'tr';
  return getNewsItems(lang)
    .map((n) => {
      const url = newsUrl(n, lang);
      const body: string | undefined = tr ? n.body : n.body_en;
      return {
        title: (tr ? n.title : n.title_en)!,
        summary: (tr ? n.summary : n.summary_en) ?? '',
        url: url ?? n.sourceUrl,
        external: !url,
        source: n.source,
        category: CATEGORY_LABELS[lang][n.category] ?? n.category,
        image: n.image,
        minutes: body ? Math.max(1, Math.round(body.split(/\s+/).length / 200)) : undefined,
      };
    });
}
