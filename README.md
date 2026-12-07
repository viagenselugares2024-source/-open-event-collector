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

## License and security

**License: MIT.** See [LICENSE](./LICENSE). The owner's authorization to license this standalone project is recorded; independent legal verification of underlying intellectual-property rights has not been performed. See `SECURITY.md` and `docs/LICENSING_REVIEW.md` for due diligence. GitHub repository visibility is configured separately from the license.

This repository is intentionally independent of any production application. No production integrations, secrets or private datasets are included.
