// The only middleware file: a src/middleware/index.ts next to it is silently ignored.
import { defineMiddleware } from 'astro:middleware';
import { denyUnlessAdmin } from './lib/admin-auth';

export const onRequest = defineMiddleware(async (context, next) => {
  // Matched on the route, not the raw URL, so encoded paths can't slip past.
  if (/^\/(admin|api)(\/|$)/.test(context.routePattern)) {
    const denied = denyUnlessAdmin(context.request);
    if (denied) return denied;
  }

  const { pathname } = new URL(context.request.url);
  // 410 Gone for .md file paths — these are relative links from upstream READMEs
  // that were crawled before source was fixed. Not valid pages on this site.
  if (pathname.endsWith('.md') && !pathname.startsWith('/_astro/')) {
    return new Response(null, { status: 410 });
  }
  return next();
});
