/**
 * Automated Brand, Institutional Evidence & Donation Compliance Gate Audit
 * Scans the compiled `dist/` directory after `astro build`.
 */

import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');

if (!fs.existsSync(DIST_DIR)) {
  console.error('FAIL: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

function walk(dir, filterFn) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterFn));
    } else if (filterFn(full)) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walk(DIST_DIR, (f) => f.endsWith('.html') && !f.includes(`${path.sep}admin${path.sep}`));
const errors = [];

// 1. Forbidden claims / Donation Compliance Gate / Brand Governance patterns
const forbiddenPatterns = [
  { label: 'Active payment gateway (Midtrans)', re: /\bmidtrans\b/i },
  { label: 'Active payment gateway (Xendit)', re: /\bxendit\b/i },
  { label: 'Active donation CTA (Donasi Sekarang)', re: /donasi sekarang/i },
  { label: 'Active donation CTA (Donate Now)', re: /donate now/i },
  { label: 'Bank transfer solicitation (Rekening Donasi)', re: /rekening donasi/i },
  { label: 'Prohibited hype wording (Segera Hadir)', re: /segera hadir/i },
  { label: 'Prohibited hype wording (Opening Soon)', re: /opening soon/i },
  { label: 'Prohibited admissions wording (PPDB)', re: /\bppdb\b/i },
  { label: 'Prohibited admissions wording (Pendaftaran Siswa)', re: /pendaftaran siswa/i },
  { label: 'Rejected domain reference (tknugraha.sch.id)', re: /tknugraha\.sch\.id/i },
  { label: 'Superseded wording (empat unit operasional)', re: /empat unit operasional/i },
  { label: 'Unverified predecessor entity (Yayasan Cahaya Qolbu)', re: /yayasan cahaya qolbu/i },
  { label: 'ISN endorsement leak (powered by ISN)', re: /powered by isn/i },
  { label: 'ISN endorsement leak (member of ISN)', re: /member of isn/i },
  { label: 'Unverified trademark symbol (® or ™)', re: /[®™]/ },
];

// 2. Collect valid internal route paths for link checking
const validRoutes = new Set(['/']);
for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (rel === 'index.html') {
    validRoutes.add('/');
  } else if (rel.endsWith('/index.html')) {
    const dirRoute = '/' + rel.slice(0, -'index.html'.length);
    validRoutes.add(dirRoute);
    validRoutes.add(dirRoute.replace(/\/$/, ''));
  } else if (rel.endsWith('.html')) {
    validRoutes.add('/' + rel.slice(0, -'.html'.length));
  }
}

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // Check forbidden patterns (strip scripts/styles so regex doesn't hit JSON-LD keys unintentionally)
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');

  for (const rule of forbiddenPatterns) {
    if (rule.re.test(visible)) {
      errors.push(`[COMPLIANCE] ${rel}: matched "${rule.label}"`);
    }
  }

  // Require authoritative legal name (STC-01)
  if (!visible.includes('YAYASAN PENDIDIKAN NUGRAHA INDONESIA')) {
    errors.push(`[STC-01] ${rel}: missing full legal entity name "YAYASAN PENDIDIKAN NUGRAHA INDONESIA"`);
  }

  // Require html lang attribute & single h1
  if (!/<html[^>]+lang="(id|en)"/i.test(html)) {
    errors.push(`[A11Y] ${rel}: missing valid <html lang="id|en">`);
  }
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`[A11Y/SEO] ${rel}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  // Verify local <img src="/..."> assets exist in dist/ or public/
  for (const match of html.matchAll(/<img\b[^>]*src="(\/[^"]+)"/gi)) {
    const assetPath = match[1].split('?')[0];
    const inDist = path.join(DIST_DIR, assetPath);
    const inPublic = path.join(PUBLIC_DIR, assetPath);
    if (!fs.existsSync(inDist) && !fs.existsSync(inPublic)) {
      errors.push(`[ASSET] ${rel}: missing image ${assetPath}`);
    }
  }

  // Verify internal <a href="/..."> links resolve to built pages
  for (const match of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/gi)) {
    const href = match[1];
    if (href.startsWith('/admin') || href.startsWith('/api')) continue;
    const normalized = href === '/' ? '/' : href.replace(/\/$/, '');
    if (!validRoutes.has(href) && !validRoutes.has(normalized)) {
      errors.push(`[LINK] ${rel}: broken internal link ${href}`);
    }
  }

  // Verify donation gate route does not exist
  if (rel.includes('dukungan-donasi') || rel.includes('/donate')) {
    errors.push(`[DONATION-GATE] ${rel}: restricted donation route must not be built`);
  }
}

// 3. Verify critical build outputs exist
const requiredFiles = ['sitemap-index.xml', 'robots.txt', '_headers', 'favicon.png'];
for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(DIST_DIR, rf))) {
    errors.push(`[SEO/SEC] Missing dist/${rf}`);
  }
}

console.log(`Scanned ${htmlFiles.length} built HTML pages.`);
if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} issue(s):`);
  for (const err of errors) console.error(' - ' + err);
  process.exit(1);
}

console.log('PASS: All Brand, Institutional Evidence, Donation Compliance, Link, Asset, SEO & A11y checks passed (0 errors).');
