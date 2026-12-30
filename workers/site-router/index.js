/**
 * Cloudflare Worker Router (Workers with Static Assets)
 * Routes Decap CMS GitHub OAuth endpoints and falls back to static `./dist` assets.
 * Legal Entity: YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI)
 */

import { onRequestGet as handleOAuthStart } from '../../functions/api/auth.js';
import { onRequestGet as handleOAuthCallback } from '../../functions/api/callback.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/api/auth') {
      return handleOAuthStart({ request, env, ctx });
    }

    if (request.method === 'GET' && url.pathname === '/api/callback') {
      return handleOAuthCallback({ request, env, ctx });
    }

    return env.ASSETS.fetch(request);
  },
};
