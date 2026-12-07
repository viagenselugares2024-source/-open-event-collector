import test from 'node:test';
import assert from 'node:assert/strict';
import { extractEvents, normalizeEvent, collectFromHtml } from '../src/collector.mjs';

test('ignores non-Event JSON-LD objects', () => {
  const data = '<script type="application/ld+json">{"@type":"Organization","name":"Demo"}</script>';
  assert.equal(extractEvents(data).length, 0);
});
test('supports standalone JSON-LD arrays', () => {
  const data = '<script type="application/ld+json">[{"@type":"Event","name":"A"},{"@type":"Organization","name":"B"}]</script>';
  assert.equal(extractEvents(data).length, 1);
});
test('invalid end-before-start event is flagged for review', () => {
  const event = normalizeEvent({
    name:'Test Event', startDate:'2030-04-20T20:00:00Z', endDate:'2030-04-20T10:00:00Z',
    url:'https://example.org/events/1',
    location:{name:'Example Hall',address:'Example City'},
  }, {now:new Date('2029-01-01')});
  assert.equal(event.status,'needs_review');
  assert.ok(event.issues.includes('end_before_start'));
});
test('past events are expired', () => {
  const event = normalizeEvent({
    name:'Past', startDate:'2020-01-01T10:00:00Z',
    url:'https://example.org/events/old',
    location:{name:'Example Hall',address:'Example City'},
  }, {now:new Date('2030-01-01')});
  assert.equal(event.status,'expired');
});
test('output never marks events as published', () => {
  const html = '<script type="application/ld+json">{"@type":"Event","name":"Demo","startDate":"2030-01-01T10:00:00Z"}</script>';
  const result = collectFromHtml(html);
  assert.equal(result.publication,'manual_review_required');
  assert.ok(result.events.every(event => event.status !== 'published'));
});
