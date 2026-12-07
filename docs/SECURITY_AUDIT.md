# Preliminary security audit

Scope: standalone source package, not the original private application.

- Local-file-only input; no automatic HTTP network requests
- No database connection or API keys required
- No runtime dependencies in package.json
- Synthetic sample fixtures
- No bundled production datasets or images
- No automatic publishing
- Manual review required for every extracted event

Run the heuristic secret scanner via `npm run security:check`.

**Limitations:** regex scanning cannot guarantee absence of secrets. Human review, code/license provenance review, dependency scanning, commit history inspection, and CI permission review remain necessary before public release.
