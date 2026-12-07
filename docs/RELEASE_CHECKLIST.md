# Release checklist

## Completed technical preparation
- [x] Independent repository separate from production app
- [x] Synthetic example data
- [x] Offline-only CLI that accepts local HTML input
- [x] No production database or service credentials needed
- [x] No dependencies declared for runtime
- [x] Automated tests and heuristic secret scan in GitHub Actions
- [x] Package marked private to prevent unintended npm publication
- [x] Documentation for reviewer and maintainer

## Mandatory before public release
- [ ] Confirm distribution rights and provenance (see LICENSING_REVIEW.md)
- [ ] Select and explicitly approve an open-source license, add LICENSE
- [ ] Human review of all files and Git commit history
- [ ] Confirm there is no sensitive data in repository metadata, workflow logs or collaborator settings
- [ ] Run final workflow on the release candidate
- [ ] Repository owner explicitly authorizes visibility change
- [ ] Rename repository to open-event-collector if desired (current GitHub name has leading hyphen)

## Post-publication
- [ ] Publish v0.1.0 release notes after validation
- [ ] Accept issues and external contributions
- [ ] Collect real adoption metrics without inventing numbers

Do not enable scheduled web scraping or publishing before adding a permission-aware source ingestion design and appropriate safeguards.
