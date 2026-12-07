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
- [ ] Owner to independently confirm contract restrictions and underlying distribution rights (see LICENSING_REVIEW.md)
- [x] Owner explicitly authorized MIT and LICENSE was added
- [x] Assistant inspected the standalone files and repository tree; owner should separately review code and git history
- [ ] Owner reviews GitHub repository settings, collaborator access, metadata and workflow logs
- [ ] Confirm final workflow run succeeds after license changes
- [x] Repository owner explicitly authorized publication on 2026-12-06
- [ ] Owner may rename repository to open-event-collector (current name has leading hyphen)

## Post-publication (GitHub visibility still private until changed manually)
- [ ] Publish v0.1.0 release notes after validation
- [ ] Accept issues and external contributions
- [ ] Collect real adoption metrics without inventing numbers

Do not enable scheduled web scraping or publishing before adding a permission-aware source ingestion design and appropriate safeguards.
