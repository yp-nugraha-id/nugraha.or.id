/**
 * Cloudflare Pages Function — Decap CMS GitHub OAuth Initiator
 * Route: GET /api/auth
 * Legal Entity: YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI)
 *
 * Required Environment Variables (set in Cloudflare Dashboard as Secrets):
 *   - GITHUB_CLIENT_ID
 *   - GITHUB_CLIENT_SECRET (used in callback.js)
 *
 * NOTE: If deployed via Workers with Static Assets (`npx wrangler deploy` + `wrangler.jsonc`)
 * instead of classic Cloudflare Pages, wire this handler from a Worker `main` entrypoint.
 */

const STATE_COOKIE = 'ypni_oauth_state';
const ALLOWED_SCOPES = 'repo,user';

function randomState() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const clientId = env.GITHUB_CLIENT_ID;

  if (!clientId) {
    return new Response(
      JSON.stringify({ error: 'GITHUB_CLIENT_ID is not configured.' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  const url = new URL(request.url);
  const state = randomState();
  const redirectUri = `${url.origin}/api/callback`;

  const authUrl = new URL('https://github.com/login/oauth/authorize');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('scope', env.GITHUB_OAUTH_SCOPE || ALLOWED_SCOPES);
  authUrl.searchParams.set('state', state);

  const isHttps = url.protocol === 'https:';
  const cookieAttrs = [
    `${STATE_COOKIE}=${state}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/api/callback',
    'Max-Age=600',
  ];
  if (isHttps) cookieAttrs.push('Secure');

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      'Set-Cookie': cookieAttrs.join('; '),
      'Cache-Control': 'no-store',
    },
  });
}
