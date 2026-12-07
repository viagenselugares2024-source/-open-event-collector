#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { collectFromHtml } from '../src/collector.mjs';
const args = process.argv.slice(2);
const file = args[0];
const sourcePosition = args.indexOf('--source');
const sourceUrl = sourcePosition === -1 ? undefined : args[sourcePosition + 1];
if (!file || file.startsWith('-') || (sourcePosition !== -1 && !sourceUrl)) {
  console.error('Usage: node bin/collect.mjs <local.html> [--source https://example.org/events]');
  process.exit(2);
}
try {
  const html = await readFile(file, 'utf8');
  console.log(JSON.stringify(collectFromHtml(html, { sourceUrl }), null, 2));
} catch (error) {
  console.error('Unable to read input:', error.code || error.message);
  process.exitCode = 1;
}
