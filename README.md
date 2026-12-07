# Open Event Collector

An offline-first, dependency-free Node.js toolkit to extract and normalize schema.org Event JSON-LD from **local HTML files**.

## Quick start

Node.js 20+ required.

```sh
npm test
npm run demo
npm run security:check
node bin/collect.mjs examples/sample-events.html --source https://events.example.org/calendar
```

The tool does **not** download webpages, execute embedded JavaScript, access databases, publish events, or require API keys. All results need editorial review. Example data uses reserved example domains.

## Features

- Extract schema.org Event nodes from JSON-LD `@graph` or arrays
- Normalize dates, venue, location and source provenance
- Flag ambiguous or missing information for review
- Detect duplicates by stable SHA-256 content keys
- JSON CLI output for integration into your own workflow

## Security and release status

**Private review candidate, not publicly licensed.** `UNLICENSED` does not grant redistribution rights. Ownership, third-party rights, and security must be reviewed before choosing a license or making the repository public. See `SECURITY.md` and `docs/PUBLICATION_REVIEW.md`.

This repository is intentionally independent of any production application. No production integrations, secrets or private datasets are included.
