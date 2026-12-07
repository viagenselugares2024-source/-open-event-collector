import test from 'node:test';
import assert from 'node:assert/strict';
import { collectFromHtml, extractEvents, normalizeEvent } from '../src/collector.mjs';
import { readFile } from 'node:fs/promises';
const html = await readFile(new URL('../examples/sample-events.html', import.meta.url), 'utf8');
test('extracts structured Event nodes from graph', () => assert.equal(extractEvents(html).length, 2));
test('returns review-only output', () => {
  const out = collectFromHtml(html, {sourceUrl:'https://events.example.org/calendar',now:new Date('2029-01-01')});
  assert.equal(out.publication, 'manual_review_required');
  assert.equal(out.events.length, 2);
  assert.equal(out.events[0].status, 'ready_for_review');
  assert.equal(out.events[1].status, 'needs_review');
});
test('deduplicates repeated events', () => {
  const copy = html.replace('</head>', '<script type="application/ld+json">'+JSON.stringify(extractEvents(html)[0])+'</script></head>');
  assert.equal(collectFromHtml(copy).count, 2);
});
test('does not trust insecure URL or ambiguous dates', () => {
  const item = normalizeEvent({name:'Test',startDate:'2030-01-01',url:'http://localhost/internal'}, {now:new Date('2029-01-01')});
  assert.equal(item.url, null);
  assert.ok(item.issues.includes('missing_or_ambiguous_start'));
  assert.ok(item.issues.includes('missing_https_url'));
});
test('ignores broken JSON blocks and extracts good blocks', () => {
  assert.equal(extractEvents('<script type="application/ld+json">{bad}</script>'+html).length, 2);
});
test('deduplication IDs ignore diacritics', () => {
  const data = {name:'Música',startDate:'2030-01-01T20:00:00Z',location:{name:'Teatro',address:'Test'}};
  assert.equal(normalizeEvent(data).id, normalizeEvent({...data,name:'Musica'}).id);
});
