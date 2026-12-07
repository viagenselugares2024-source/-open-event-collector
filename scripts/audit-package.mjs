import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
const root = new URL('../', import.meta.url);
const findings = [];
const skipped = new Set(['.git', 'node_modules']);
const sensitiveNames = /(^|\/)(\.env(\.|$)|id_rsa|id_ed25519|\.npmrc$|credentials?\.json$|service.account.*\.json$)/i;
const keyPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/,
  /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bSUPABASE_SERVICE_ROLE_KEY\s*[:=]\s*["']?[A-Za-z0-9._-]{20,}/,
];
async function walk(dir) {
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    if (skipped.has(ent.name)) continue;
    const file = path.join(dir, ent.name);
    const rel = path.relative(new URL('.', root).pathname, file).replaceAll('\\','/');
    if (ent.isDirectory()) { await walk(file); continue; }
    if (sensitiveNames.test(rel)) { findings.push(`Sensitive filename: ${rel}`); continue; }
    const body = await readFile(file, 'utf8');
    for (const p of keyPatterns) if (p.test(body)) findings.push(`Potential secret in ${rel}: ${p.source}`);
  }
}
await walk(new URL('.', root).pathname);
if (findings.length) { console.error(findings.join('\n')); process.exitCode = 1; }
else console.log('PASS: no known secret patterns or sensitive file names in package (heuristic only).');
