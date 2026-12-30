/**
 * Cloudflare Pages Function — Decap CMS GitHub OAuth Callback
 * Route: GET /api/callback
 * Legal Entity: YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI)
 *
 * Required Environment Variables (set in Cloudflare Dashboard as Secrets):
 *   - GITHUB_CLIENT_ID
 *   - GITHUB_CLIENT_SECRET
 * Optional:
 *   - ALLOWED_ORIGIN (default: request origin, restricted to approved YPNI origins)
 */

const STATE_COOKIE = 'ypni_oauth_state';
const APPROVED_ORIGINS = new Set([
  'https://nugraha.or.id',
  'https://www.nugraha.or.id',
]);

function getCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) return part.slice(idx + 1).trim();
  }
  return null;
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function renderAuthResponse(status, content, expectedOrigin, clearCookieHeader) {
  const safeContent = JSON.stringify(content).replace(/</g, '\\u003c');
  const safeOrigin = JSON.stringify(expectedOrigin).replace(/</g, '\\u003c');
  const safeStatus = status === 'success' ? 'success' : 'error';

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Authentication — YPNI CMS</title>
  </head>
  <body>
    <p>Completing authentication...</p>
    <script>
      (function () {
        var provider = 'github';
        var status = ${JSON.stringify(safeStatus)};
        var content = ${safeContent};
        var expectedOrigin = ${safeOrigin};

        function receiveMessage(event) {
          if (expectedOrigin && event.origin !== expectedOrigin) {
            return;
          }
          window.opener.postMessage(
            'authorization:' + provider + ':' + status + ':' + JSON.stringify(content),
            event.origin
          );
          window.removeEventListener('message', receiveMessage, false);
        }

        if (window.opener) {
          window.addEventListener('message', receiveMessage, false);
          window.opener.postMessage('authorizing:' + provider, expectedOrigin || '*');
        } else {
          document.body.textContent = 'No opener window detected. You may close this tab.';
        }
      })();
    </script>
  </body>
</html>`;

  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  };
  if (clearCookieHeader) headers['Set-Cookie'] = clearCookieHeader;

  return new Response(html, { status: 200, headers });
}

function resolveAllowedOrigin(requestUrl, env) {
  if (env.ALLOWED_ORIGIN && APPROVED_ORIGINS.has(env.ALLOWED_ORIGIN)) {
    return env.ALLOWED_ORIGIN;
  }
  const origin = requestUrl.origin;
  if (APPROVED_ORIGINS.has(origin) || origin.endsWith('.nugraha-or-id.pages.dev')) {
    return origin;
  }
  return 'https://nugraha.or.id';
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const expectedOrigin = resolveAllowedOrigin(url, env);
  const isHttps = url.protocol === 'https:';
  const clearCookie = [
    `${STATE_COOKIE}=`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/api/callback',
    'Max-Age=0',
    ...(isHttps ? ['Secure'] : []),
  ].join('; ');

  const errorParam = url.searchParams.get('error');
  if (errorParam) {
    return renderAuthResponse(
      'error',
      { message: url.searchParams.get('error_description') || errorParam },
      expectedOrigin,
      clearCookie
    );
  }

  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const savedState = getCookie(request.headers.get('Cookie'), STATE_COOKIE);

  if (!code || !state || !savedState || !timingSafeEqual(state, savedState)) {
    return renderAuthResponse(
      'error',
      { message: 'Invalid or expired OAuth state parameter.' },
      expectedOrigin,
      clearCookie
    );
  }

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return renderAuthResponse(
      'error',
      { message: 'GitHub OAuth credentials are not configured on the server.' },
      expectedOrigin,
      clearCookie
    );
  }

  let tokenData;
  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
        state,
      }),
    });

    if (!tokenRes.ok) {
      return renderAuthResponse(
        'error',
        { message: `GitHub token exchange failed (${tokenRes.status}).` },
        expectedOrigin,
        clearCookie
      );
    }

    tokenData = await tokenRes.json();
  } catch {
    return renderAuthResponse(
      'error',
      { message: 'Unable to reach GitHub OAuth server.' },
      expectedOrigin,
      clearCookie
    );
  }

  if (!tokenData || !tokenData.access_token) {
    return renderAuthResponse(
      'error',
      { message: tokenData?.error_description || tokenData?.error || 'Missing access token.' },
      expectedOrigin,
      clearCookie
    );
  }

  return renderAuthResponse(
    'success',
    { token: tokenData.access_token, provider: 'github' },
    expectedOrigin,
    clearCookie
  );
}
