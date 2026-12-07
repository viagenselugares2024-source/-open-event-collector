import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { collectFromHtml, normalizeEvent } from '../src/collector.mjs';

test('never performs outbound fetch for supplied URLs', () => {
  const saved = globalThis.fetch;
  globalThis.fetch = () => { throw new Error('fetch called unexpectedly'); };
  try {
    const out = collectFromHtml('<script type="application/ld+json">{"@type":"Event","name":"A","startDate":"2030-02-01T12:00:00Z","url":"https://example.org/test"}</script>');
    assert.equal(out.count, 1);
  } finally { globalThis.fetch = saved; }
});
test('does not accept URL credentials or non-HTTPS protocols', () => {
  for (const url of ['https://user:password@example.org/', 'javascript:alert(1)', 'file:///etc/passwd', 'http://example.org/']) {
    assert.equal(normalizeEvent({name:'Test', startDate:'2030-02-01T12:00:00Z', url}).url, null);
  }
});
test('package uses MIT license and prevents accidental npm publication', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url)));
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.private, true);
  assert.equal(Object.keys(pkg.dependencies || {}).length, 0);
});
