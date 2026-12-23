/**
 * Isolated Cloudflare Worker — Non-Transactional Partnership Inquiry Handler
 * Endpoint: POST /api/inquiry
 * Legal Entity: YAYASAN PENDIDIKAN NUGRAHA INDONESIA (YPNI)
 *
 * NOTE: Not deployed. Configure secrets via `wrangler secret put` before production use:
 *   - TURNSTILE_SECRET_KEY (Cloudflare Turnstile server secret)
 *   - RESEND_API_KEY       (Transactional email provider API key)
 *   - INQUIRY_TO_EMAIL     (Default: info@nugraha.or.id)
 *   - INQUIRY_FROM_EMAIL   (Verified sender on nugraha.or.id)
 */

const ALLOWED_ORIGINS = new Set([
  'https://nugraha.or.id',
  'https://www.nugraha.or.id',
]);

const ALLOWED_CATEGORIES = new Set([
  'csr-inkind',
  'program-collaboration',
  'future-philanthropy-updates',
  'general',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body, status, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Vary'] = 'Origin';
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function cleanText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (url.pathname !== '/api/inquiry') {
      return jsonResponse({ error: 'Not found' }, 404, origin);
    }

    if (request.method === 'OPTIONS') {
      return jsonResponse({}, 204, origin);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405, origin);
    }

    // Reject overly large payloads early
    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > 16384) {
      return jsonResponse({ error: 'Payload too large' }, 413, origin);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, origin);
    }

    const name = cleanText(payload.name, 120);
    const organization = cleanText(payload.organization, 140);
    const email = cleanText(payload.email, 160);
    const phone = cleanText(payload.phone, 30);
    const category = cleanText(payload.category, 40);
    const message = cleanText(payload.message, 2000);
    const pdpConsent = payload.pdpConsent === 'on' || payload.pdpConsent === true;
    const turnstileToken = cleanText(payload['cf-turnstile-response'], 2048);

    if (!name || name.length < 2) {
      return jsonResponse({ error: 'Invalid name' }, 400, origin);
    }
    if (!EMAIL_RE.test(email)) {
      return jsonResponse({ error: 'Invalid email' }, 400, origin);
    }
    if (!ALLOWED_CATEGORIES.has(category)) {
      return jsonResponse({ error: 'Invalid inquiry category' }, 400, origin);
    }
    if (!message || message.length < 10) {
      return jsonResponse({ error: 'Message too short' }, 400, origin);
    }
    if (!pdpConsent) {
      return jsonResponse({ error: 'UU PDP consent is required' }, 400, origin);
    }

    // Verify Cloudflare Turnstile when configured
    if (env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) {
        return jsonResponse({ error: 'Anti-spam verification required' }, 400, origin);
      }
      const verifyBody = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
        remoteip: request.headers.get('CF-Connecting-IP') || '',
      });
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: verifyBody,
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return jsonResponse({ error: 'Anti-spam verification failed' }, 403, origin);
      }
    }

    if (!env.RESEND_API_KEY) {
      return jsonResponse(
        { error: 'Email relay is not configured yet' },
        503,
        origin
      );
    }

    const toEmail = env.INQUIRY_TO_EMAIL || 'info@nugraha.or.id';
    const fromEmail = env.INQUIRY_FROM_EMAIL || 'no-reply@nugraha.or.id';
    const textBody = [
      'Penjajakan Kemitraan / Kontak Resmi — nugraha.or.id',
      '====================================================',
      `Nama: ${name}`,
      `Instansi: ${organization || '-'}`,
      `Email: ${email}`,
      `Telepon/WA: ${phone || '-'}`,
      `Kategori: ${category}`,
      `Persetujuan UU PDP: YA`,
      '',
      'Pesan:',
      message,
    ].join('\n');

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[nugraha.or.id] Penjajakan Baru — ${category}`,
        text: textBody,
      }),
    });

    if (!mailRes.ok) {
      return jsonResponse({ error: 'Failed to deliver inquiry' }, 502, origin);
    }

    return jsonResponse({ ok: true }, 200, origin);
  },
};
