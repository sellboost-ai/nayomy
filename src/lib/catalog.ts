import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/utils';

/** Topic chips on the home page. Each one groups real catalog categories. */
export const TOPICS = [
  { key: 'code',     icon: 'code',   color: '#b45309', tr: 'Kod & Geliştirme',   en: 'Code & Development' },
  { key: 'image',    icon: 'image',  color: '#2563eb', tr: 'Tasarım & Görsel',   en: 'Design & Image' },
  { key: 'chat',     icon: 'chat',   color: '#0891b2', tr: 'Sohbet Botları',     en: 'Chatbots' },
  { key: 'audio',    icon: 'audio',  color: '#7c3aed', tr: 'Ses & Müzik',        en: 'Audio & Music' },
  { key: 'docs',     icon: 'text',   color: '#0d9488', tr: 'Yazı & Belge',       en: 'Writing & Documents' },
  { key: 'data',     icon: 'data',   color: '#15803d', tr: 'Veri & Veritabanı',  en: 'Data & Databases' },
  { key: 'research', icon: 'search', color: '#dc2626', tr: 'Arama & Araştırma',  en: 'Search & Research' },
  { key: 'business', icon: 'slides', color: '#b45309', tr: 'İş & Finans',        en: 'Business & Finance' },
  { key: 'security', icon: 'shield', color: '#2563eb', tr: 'Güvenlik',           en: 'Security' },
] as const;

export type TopicKey = (typeof TOPICS)[number]['key'];

const CATEGORY_TOPIC: Record<string, TopicKey> = {
  'Development': 'code', 'Developer Tools': 'code', 'Code AI': 'code', 'Coding Agents': 'code',
  'Code Execution': 'code', 'Command Line': 'code', 'Version Control': 'code', 'Frontend': 'code',
  'Backend': 'code', 'Languages': 'code', 'Testing': 'code', 'Mobile': 'code', 'DevOps': 'code',
  'Design': 'image', 'Visual AI': 'image', 'Art & Culture': 'image', 'Multimedia Process': 'image',
  'Chat AI': 'chat', 'Communication': 'chat',
  'Audio AI': 'audio', 'Music AI': 'audio', 'Text-to-Speech': 'audio',
  'Document': 'docs', 'File Systems': 'docs', 'Translation Services': 'docs',
  'Databases': 'data', 'Data Platforms': 'data', 'Data Science Tools': 'data', 'Data': 'data',
  'Customer Data Platforms': 'data',
  'Search & Data Extraction': 'research', 'Knowledge & Memory': 'research', 'Browser Automation': 'research',
  'Business': 'business', 'Finance & Fintech': 'business', 'Marketing': 'business',
  'Workplace & Productivity': 'business', 'Support & Service Management': 'business',
  'Security': 'security',
};

export interface CatalogItem {
  /** `${collection}/${content id}` — matches the keys in catalog-history.json */
  key: string;
  name: string;
  desc: string;
  category: string;
  kind: 'skill' | 'mcp' | 'cursor' | 'tool';
  url: string;
  topic?: TopicKey;
  repo?: string;
  stars: number;
}

/** Every catalog entry (skills, MCP servers, Cursor rules, AI tools) in one shape. */
export async function getCatalog(lang: Lang): Promise<CatalogItem[]> {
  const [skills, mcps, cursors, tools] = await Promise.all([
    getCollection('skills'), getCollection('mcp'), getCollection('cursor-rules'), getCollection('tools'),
  ]);
  const tr = lang === 'tr';
  const p = tr ? '/tr' : '';

  return [
    ...tools.map(({ id, data: d }) => ({
      key: `tools/${id}`, kind: 'tool' as const, url: `${p}/tools/${id}`, name: d.name,
      desc: (tr && d.tagline_tr) || d.tagline, category: (tr && d.category_tr) || d.category,
      topic: CATEGORY_TOPIC[d.category], stars: 0,
    })),
    ...mcps.map(({ id, data: d }) => ({
      key: `mcp/${id}`, kind: 'mcp' as const, url: `${p}/mcp/${id}`, name: d.name.split('/').pop() || d.name,
      desc: (tr && d.description_tr) || d.description, category: d.category,
      topic: CATEGORY_TOPIC[d.category], repo: d.repo, stars: d.stars ?? 0,
    })),
    ...skills.map(({ id, data: d }) => ({
      key: `skills/${id}`, kind: 'skill' as const, url: `${p}/skill/${id}`, name: d.name,
      desc: (tr && d.description_tr) || d.description_en, category: d.category,
      topic: CATEGORY_TOPIC[d.category], repo: d.repo, stars: d.stars ?? 0,
    })),
    ...cursors.map(({ id, data: d }) => ({
      key: `cursor-rules/${id}`, kind: 'cursor' as const, url: `${p}/cursor-rules/${id}`,
      name: d.clean_name ?? d.name, desc: (tr && d.description_tr) || d.description, category: d.category,
      topic: CATEGORY_TOPIC[d.category], repo: d.repo, stars: d.stars ?? 0,
    })),
  ];
}
