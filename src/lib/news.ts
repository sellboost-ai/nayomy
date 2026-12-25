import newsData from '../../news.json';
import type { Lang } from '../i18n/utils';

const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  tr: { urun: 'Ürün', sirket: 'Şirket', trend: 'Trend' },
  en: { urun: 'Product', sirket: 'Company', trend: 'Trend' },
};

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

/** Published news, newest first — same visibility rules as /haberler and /news. */
export function getNews(lang: Lang): NewsCard[] {
  const tr = lang === 'tr';
  const time = (n: any) => new Date(n.publishedAt || n.pubDate).getTime();
  return (newsData.items as any[])
    .filter((n) => tr || (n.slug_en && n.title_en && n.body_en))
    .sort((a, b) => time(b) - time(a))
    .map((n) => {
      const slug = tr ? n.slug : n.slug_en;
      const body: string | undefined = tr ? n.body : n.body_en;
      return {
        title: tr ? n.title : n.title_en,
        summary: (tr ? n.summary : n.summary_en) ?? '',
        url: slug ? `/${tr ? 'haberler' : 'news'}/${slug}/` : n.sourceUrl,
        external: !slug,
        source: n.source,
        category: CATEGORY_LABELS[lang][n.category] ?? n.category,
        image: n.image,
        minutes: body ? Math.max(1, Math.round(body.split(/\s+/).length / 200)) : undefined,
      };
    });
}
