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
