import { createHash, timingSafeEqual } from 'node:crypto';

const sha256 = (value: string) => createHash('sha256').update(value).digest();

/**
 * Basic auth for the admin panel and its API. Returns the response to send when
 * access is denied, or null when the password is correct. The username is ignored.
 *
 * Reads process.env only: import.meta.env would inline the password into the build.
 */
export function denyUnlessAdmin(request: Request): Response | null {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return new Response('ADMIN_PASSWORD env variable tanımlı değil', { status: 500 });
  }

  const [scheme, encoded = ''] = (request.headers.get('authorization') ?? '').split(' ');
  if (scheme.toLowerCase() === 'basic') {
    const credentials = Buffer.from(encoded, 'base64').toString('utf8');
    const password = credentials.slice(credentials.indexOf(':') + 1);
    if (timingSafeEqual(sha256(password), sha256(expected))) return null;
  }

  return new Response('Giriş gerekli', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Nayomy Admin"', 'Cache-Control': 'no-store' },
  });
}
