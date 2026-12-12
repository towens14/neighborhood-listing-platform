# Chaos & Resilience Drill Log

## Project Information
- Student: Tavia Owens
- Project: Oakridge Residences
- Repository: towens14/neighborhood-listing-platform
- Branch: tavia/chaos-resilience
- Test Date: December 7, 2026

## 1. Resilience Safety Nets

- Implemented SVG fallback for broken property images.
- Preserved image alternative text in the component.
- Implemented accessible database outage alerts.
- Added a keyboard-accessible Retry Connection button.
- Configured BullMQ exponential backoff.
- Configured PostgreSQL, Redis, Express and NGINX.
- Configured the API container to run as a non-root user.

## 2. Database Disconnect Drill

| Test | Result |
|---|---|
| PostgreSQL disconnected | PASS |
| Website remained visible | PASS |
| Search filters remained visible | PASS |
| Accessible error alert displayed | PASS |
| Retry Connection button displayed | PASS |
| PostgreSQL restarted | PASS |
| Property data preserved | PASS |
| Recovery after backend repair | PASS |
| Automatic recovery without API restart | Pending verification |

### Troubleshooting and Resolution

During the initial recovery test, the API experienced
HTTP request timeouts despite PostgreSQL accepting
connections.

Direct database testing confirmed that all three
property records remained intact.

The BullMQ Redis connection configuration was updated
to use explicit ioredis client instances.

After rebuilding the API, the health endpoint returned:

{"status":"healthy","database":"connected"}

The frontend subsequently displayed all three listings.

## 3. Broken Image Drill

Property tested: Mid-Century Modern Villa (prop-101).

| Test | Result |
|---|---|
| Broken image fallback displayed | PASS |
| Gray placeholder displayed | PASS |
| 16:9 image dimensions maintained | PASS |
| Property details remained visible | PASS |
| Three-column layout remained aligned | PASS |
| Other property images unaffected | PASS |

## 4. Simulated MLS API Failure

A controlled local HTTP 500 endpoint was used to
simulate an external MLS service failure.

BullMQ configuration:
- Total attempts: 3
- Backoff type: Exponential
- Initial delay: 2000 milliseconds
- Failed jobs retained for inspection

Observed terminal logs:

2026-12-08T01:26:02.629Z
MLS job 1 failed Attempt 1/3 RESO API returned HTTP 500

2026-12-08T01:26:04.698Z
MLS job 1 failed Attempt 2/3 RESO API returned HTTP 500

The observed first retry interval was 2.069 seconds.

Final retry and Redis failed-job retention:
Pending verification.

The worker simulates endpoint failures and retries;
it does not perform live MLS data ingestion.

## 5. Keyboard & Screen Reader Defense

Screen reader: Windows Narrator

| Task | Result |
|---|---|
| Landmark navigation | PASS |
| Filter accessibility | PASS |
| Sponsor identification | PASS |
| Property information | PASS |
| Favorite toggle | PASS |

All five screen reader tasks passed based on
manual student testing.

## 6. Conclusion

The application demonstrated graceful error handling,
broken-media resilience, database data preservation,
accessible navigation and exponential retry behavior.

Remaining verification items are documented above.


## 7. Technical implementation verification — December 11, 2026

Branch: `tavia/technical-implementation` • PR #26

Verified code commit: `b3be418f8c888925ea884d2e403dc00cf09aeadf`.

[GitHub Actions run 7](https://github.com/towens14/neighborhood-listing-platform/actions/runs/48928019996)

| Check | Observed result |
|---|---|
| Compose configuration | PASS |
| Multi-stage production build and startup | PASS |
| API health, proxy, seed data, sponsor endpoint | PASS |
| Condo filter, zero results, invalid minimum price | PASS |
| React SearchFilters unit test | PASS |
| axe CLI automated scan | PASS |
| Lighthouse report generation | PASS |
| Accessibility reports artifact uploaded | PASS |

[Download accessibility reports](https://github.com/towens14/neighborhood-listing-platform/actions/runs/48928019996/artifacts/16597180450).

Earlier runs failed before axe could scan because ChromeDriver did not match the runner's actual Chrome executable. The workflow now resolves the driver version from the installed Chrome build using Chrome for Testing metadata. No accessibility rules were disabled.

Lighthouse report generation does not by itself establish a particular accessibility score or full WCAG conformance. Independent Gemini review and manual verification of newly changed interactive states remain pending. The initial npm installation also reported six dependency-audit warnings (three moderate, one high, two critical); triage is pending, and no forced dependency upgrades were applied.


## 8. Dual-AI code review — December 11, 2026

ChatGPT inspected the full App, filter, card, sponsor and Express route source. Gemini independently reviewed supplied public source excerpts after direct PR retrieval failed; excerpts abbreviated interpolation and styles. Gemini did not access the full repository or run the code.

Both recognized parameterized queries, filter validation, semantic controls, labels, abort/cleanup and error feedback. Gemini identified URL scheme validation, card/link interaction, paused-search state, sponsor fetch cadence and manual testing. ChatGPT additionally identified dynamically mounted live regions, changing toggle labels and inconsistent numeric step.

Review remediation committed through `45e0cb019e8d0677bbb5d1bff057dfa5b3560486`: HTTPS-only external URL helper with tests, safe property fallback and sponsor links, persistent status region, valid integer input step, clearer paused search, separate sponsor request lifecycle, stable favorite label and explicit link focus cue. The existing card button already had relative z-10, mitigating overlay interception; pointer/keyboard testing remains necessary. The property link intentionally targets its own article anchor in this Docker demo; a distinct detail route is outside this change.

[Post-review validation run](https://github.com/towens14/neighborhood-listing-platform/actions/runs/48928590139). Prior axe output explicitly reported zero violations on one page, not full WCAG certification. Manual screen-reader testing on the new revision and dependency triage remain pending.
