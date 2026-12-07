import { createHash } from 'node:crypto';

const clean = value => typeof value === 'string' ? value.trim() : '';
const token = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const fingerprint = value => createHash('sha256').update(value).digest('hex');

function walk(value, events, depth = 0) {
  if (depth > 20 || !value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach(item => walk(item, events, depth + 1));
  const types = [value['@type']].flat().filter(Boolean);
  if (types.some(type => typeof type === 'string' && (type === 'Event' || type.startsWith('https://schema.org/Event') || type.startsWith('http://schema.org/Event')))) events.push(value);
  if (value['@graph']) walk(value['@graph'], events, depth + 1);
}

export function extractEvents(html) {
  const results = [];
  const pattern = /<script\b(?=[^>]*\btype\s*=\s*["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script\s*>/gi;
  for (const [, payload] of String(html).matchAll(pattern)) {
    try { walk(JSON.parse(payload.trim()), results); }
    catch { /* broken blocks do not prevent parsing other blocks */ }
  }
  return results;
}

function date(value) {
  if (!clean(value)) return null;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) return null;
  const milliseconds = Date.parse(value);
  return Number.isFinite(milliseconds) ? new Date(milliseconds).toISOString() : null;
}

function address(location) {
  const raw = location?.address;
  if (typeof raw === 'string') return clean(raw) || null;
  if (!raw || typeof raw !== 'object') return null;
  return [raw.streetAddress, raw.addressLocality, raw.addressRegion, raw.addressCountry].map(clean).filter(Boolean).join(', ') || null;
}

function safeUrl(input) {
  if (typeof input !== 'string') return null;
  try { const url = new URL(input); return url.protocol === 'https:' && !url.username && !url.password ? url.href : null; }
  catch { return null; }
}

export function normalizeEvent(event, { sourceUrl, now = new Date() } = {}) {
  const title = clean(event?.name) || clean(event?.headline) || null;
  const start = date(event?.startDate);
  const end = date(event?.endDate);
  const location = Array.isArray(event?.location) ? event.location[0] : event?.location;
  const venue = typeof location === 'object' ? clean(location?.name) || null : null;
  const where = typeof location === 'string' ? clean(location) : address(location);
  const url = safeUrl(event?.url) || safeUrl(sourceUrl);
  const issues = [];
  if (!title) issues.push('missing_title');
  if (!start) issues.push('missing_or_ambiguous_start');
  if (!venue) issues.push('missing_venue');
  if (!where) issues.push('missing_address');
  if (!url) issues.push('missing_https_url');
  if (start && end && Date.parse(end) < Date.parse(start)) issues.push('end_before_start');
  const key = fingerprint([token(title), start ?? '', token(venue)].join('|'));
  const nowMs = new Date(now).getTime();
  const expired = Boolean(start && Number.isFinite(nowMs) && (end ? Date.parse(end) : Date.parse(start) + 86400000) < nowMs);
  return {
    id: key.slice(0, 16), title, start, end, venue, address: where, url,
    status: expired ? 'expired' : issues.length ? 'needs_review' : 'ready_for_review',
    issues,
    provenance: { source_url: safeUrl(sourceUrl), extracted_from: 'schema.org/Event JSON-LD' }
  };
}

export function collectFromHtml(html, options = {}) {
  const seen = new Set();
  const events = [];
  for (const raw of extractEvents(html)) {
    const item = normalizeEvent(raw, options);
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    events.push(item);
  }
  return { count: events.length, events, publication: 'manual_review_required' };
}
