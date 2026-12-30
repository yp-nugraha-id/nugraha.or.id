/**
 * Cloudflare Worker Router (Workers with Static Assets)
 * Routes Decap CMS GitHub OAuth endpoints and falls back to static `./dist` assets.
 * Legal Entity: YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI)
 */

import { onRequestGet as handleOAuthStart } from '../../functions/api/auth.js';
import { onRequestGet as handleOAuthCallback } from '../../functions/api/callback.js';

const ADMIN_CSP =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com https://cdn.jsdelivr.net; " +
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' data: https://fonts.gstatic.com; " +
  "img-src 'self' data: blob: https:; " +
  "connect-src 'self' https://api.github.com https://github.com https://raw.githubusercontent.com https://unpkg.com; " +
  "worker-src 'self' blob:; " +
  "frame-src 'self' https://github.com; " +
  "object-src 'none'; " +
  "base-uri 'self';";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/api/auth') {
      return handleOAuthStart({ request, env, ctx });
    }

    if (request.method === 'GET' && url.pathname === '/api/callback') {
      return handleOAuthCallback({ request, env, ctx });
    }

    const assetResponse = await env.ASSETS.fetch(request);

    // Ensure /admin/* gets a single Decap-compatible CSP header (not intersected with /* CSP)
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      const headers = new Headers(assetResponse.headers);
      headers.set('Content-Security-Policy', ADMIN_CSP);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
};
