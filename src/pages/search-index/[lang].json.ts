import type { APIRoute } from 'astro';
import { getCatalog } from '../../lib/catalog';
import { getNews } from '../../lib/news';
import type { Lang } from '../../i18n/utils';

export const prerender = true;

export const getStaticPaths = () => [{ params: { lang: 'tr' } }, { params: { lang: 'en' } }];

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const news = getNews(lang).map((n) => ({
    n: n.title, d: n.summary, c: n.category, k: 'news', u: n.url, t: undefined, r: n.source,
  }));
  const catalog = (await getCatalog(lang)).map((i) => ({
    n: i.name, d: i.desc.slice(0, 220), c: i.category, k: i.kind, u: i.url, t: i.topic, r: i.repo,
  }));
  return new Response(JSON.stringify([...news, ...catalog]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
