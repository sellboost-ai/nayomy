// Admin panelinin tek aksiyonu: yayındaki bir haberi kaldırmak.
// Haber news.json'dan news-pending.json'a "unpublished" olarak taşınır; kaynağı
// orada kayıtlı kaldığı için günlük tarayıcı aynı haberi yeniden yayınlamaz.
import type { APIRoute } from 'astro';
import { denyUnlessAdmin } from '../../lib/admin-auth';

export const prerender = false;

const GITHUB_TOKEN = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
const REPO_OWNER = import.meta.env.GITHUB_OWNER || process.env.GITHUB_OWNER || 'sellboost-ai';
const REPO_NAME = import.meta.env.GITHUB_REPO || process.env.GITHUB_REPO || 'nayomy';
const BRANCH = 'master';

const reply = (status: number, data: unknown) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

async function github(path: string, options: RequestInit = {}) {
  const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
  return res.json();
}

const post = (path: string, body: unknown, method = 'POST') =>
  github(path, { method, body: JSON.stringify(body) });

// The contents API returns no content for files over 1 MB, so read the raw blob.
async function readJson(tree: { path: string; sha: string }[], path: string) {
  const blob = await github(`git/blobs/${tree.find((f) => f.path === path)!.sha}`);
  return JSON.parse(Buffer.from(blob.content, 'base64').toString('utf-8'));
}

export const POST: APIRoute = async ({ request }) => {
  // Checked here as well as in the middleware: this endpoint commits to the repo.
  const denied = denyUnlessAdmin(request);
  if (denied) return denied;

  if (!GITHUB_TOKEN) return reply(500, { error: 'GITHUB_TOKEN tanımlı değil' });

  try {
    const { action, id } = await request.json();
    if (!action || !id) return reply(400, { error: 'action ve id gerekli' });
    if (action !== 'unpublish') return reply(400, { error: 'Geçersiz action' });

    const head = (await github(`git/ref/heads/${BRANCH}`)).object.sha;
    const { tree, sha: baseTree } = await github(`git/trees/${head}`);
    const [news, pending] = await Promise.all([readJson(tree, 'news.json'), readJson(tree, 'news-pending.json')]);

    const item = news.items.find((i: any) => i.id === id);
    if (!item) return reply(404, { error: 'Haber bulunamadı' });

    const now = new Date().toISOString();
    news.items = news.items.filter((i: any) => i.id !== id);
    pending.items.unshift({ ...item, status: 'unpublished', unpublishedAt: now });
    news.updatedAt = pending.updatedAt = now;

    // Both files go into one commit. The ref update is not forced, so it fails
    // instead of overwriting if something else was pushed in the meantime.
    const file = (path: string, json: unknown) => ({
      path, mode: '100644', type: 'blob', content: JSON.stringify(json, null, 2),
    });
    const newTree = await post('git/trees', {
      base_tree: baseTree,
      tree: [file('news.json', news), file('news-pending.json', pending)],
    });
    const commit = await post('git/commits', {
      message: `news: yayından kaldır — ${item.title.slice(0, 60)}`,
      tree: newTree.sha,
      parents: [head],
    });
    await post(`git/refs/heads/${BRANCH}`, { sha: commit.sha }, 'PATCH');

    return reply(200, { ok: true });
  } catch (e: any) {
    console.error('API hatası:', e);
    return reply(500, { error: e.message });
  }
};
