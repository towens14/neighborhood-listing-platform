# Oakridge Residences — Verification Evidence

## Chaos & Resilience Drill Log

## Project Information
- Student: Tavia Owens
- Project: Oakridge Residences
- Repository: towens14/neighborhood-listing-platform
- Branch: tavia/chaos-resilience
- Initial manual test date: December 7, 2026
- Automated follow-up: December 14, 2026 (December 15 UTC)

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
| Automatic recovery without API restart | PASS — automated follow-up |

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

Final retry and Redis failed-job retention: PASS — automated follow-up (see Section 7).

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

Both previously pending verification items passed in the isolated automated follow-up. The original manual evidence is retained above.

## 7. Automated Final Verification — December 14, 2026 (PST)

- Workflow: [Chaos final verification — successful run](https://github.com/towens14/neighborhood-listing-platform/actions/runs/49455774333)
- Test branch: `tavia/chaos-final-verification`
- Tested commit: `2f3b396a27a92001885a1f74e10b4538644849fb`
- Environment: isolated production Docker Compose stack (PostgreSQL, Redis, API, NGINX client) on a GitHub Actions runner, with a controlled HTTP 500 fixture and disposable credentials.
- Result: SUCCESS. Both verification steps completed successfully. Screenshots and MLS log are available in the run's `chaos-verification` artifact.

### Database disconnect and recovery — PASS

The automation stopped PostgreSQL, reloaded the browser, verified the heading, search landmark, service alert and Retry Connection button, then started PostgreSQL. It focused Retry Connection and pressed Enter without refreshing. All three listings returned, the alert disappeared, the API container's start timestamp remained unchanged, and no unhandled browser exception occurred.

Observed workflow output (UTC):

```text
2026-12-15T03:33:20.8360390Z PASS: Database disconnected; header and filters intact; alert and keyboard Retry Connection recovered all 3 listings without API restart or unhandled browser exception.
```

### Simulated upstream HTTP 500 and failed-job retention — PASS

Observed API logs (UTC):

```text
2026-12-15T03:33:21.003Z MLS job 1 failed Attempt 1/3 RESO API returned HTTP 500
2026-12-15T03:33:23.072Z MLS job 1 failed Attempt 2/3 RESO API returned HTTP 500
2026-12-15T03:33:27.098Z MLS job 1 failed Attempt 3/3 RESO API returned HTTP 500
{"status":"healthy","database":"connected"}
PASS: MLS job 1 failed all three attempts; Redis failed queue retains the job (score 1797305607095); property records unchanged and API remains healthy.
```

- First retry interval: 2.069 seconds.
- Second retry interval: 4.026 seconds.
- Three total attempts (initial attempt plus two retries); no fourth attempt.
- The job was retained in Redis's failed sorted set. The listings JSON matched before and after the failure, and the API health check succeeded.
- The CI containers and test volumes were cleaned up after the run. No live production database was disconnected or modified.

### Final drill status

| Required deliverable | Final result |
| --- | --- |
| Resilience safety nets | PASS — implementation and historical manual evidence |
| Database outage and keyboard retry recovery | PASS — automated follow-up |
| Broken-image fallback and 16:9 layout | PASS — historical manual evidence |
| MLS HTTP 500, exponential backoff and failed-job retention | PASS — automated follow-up |
| Five keyboard/screen reader tasks | PASS — original Windows Narrator manual test |

The manual screen reader results were not re-run in the automated follow-up. This log distinguishes manual evidence from the later automated verification.
