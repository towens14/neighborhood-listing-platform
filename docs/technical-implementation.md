# Oakridge Residences — Technical Implementation

Student: Tavia Owens

The existing repository has two application paths: the deployed Next.js/Supabase platform and the separate React/Vite + Express + PostgreSQL Docker application used for this technical assignment. This change targets the latter; the deployed Next.js platform is not replaced.

## Four-week implementation mapping

| Week | Implementation | Verification |
|---|---|---|
| 1 | Existing SQL seed and shared TypeScript contracts; development Compose with Redis, database and API health checks | Compose configuration and HTTP smoke tests |
| 2 | Existing semantic PropertyCard, SponsorBanner and SearchFilters; responsive Tailwind layout and keyboard feedback | Unit tests, axe scan, manual keyboard checks |
| 3 | Debounced API filters, URL parameters, invalid-input feedback, empty state, retry behavior, local favorites | API smoke checks and browser tests |
| 4 | Existing production multi-stage Dockerfiles, CI workflow, axe and Lighthouse report | GitHub Actions run and manual sign-off |

## Run locally

From the repo root, copy the example environment file to .env (do not overwrite an existing local configuration). On Windows PowerShell: `Copy-Item .env.example .env`.

```bash
docker compose up --build -d
docker compose ps
curl http://localhost:5000/health
curl http://localhost:3000/api/properties
```

Open http://localhost:3000. Try the condo filter, a minimum price of 9999999, a negative price, and a saved listing followed by a reload. Verify the URL updates. Stop with `docker compose down`; the named PostgreSQL volume is retained.

Production: `docker compose -f docker-compose.prod.yml up --build -d`; open http://localhost:8080. Use unique credentials outside local development.

## Verification status
Existing chaos testing results are recorded in EVIDENCE.md. The new workflow is configured but its execution must be checked in GitHub Actions. Docker is not available in the editing environment; new runtime results are not yet verified. Manual WCAG checks, screen-reader checks for the changed search flow, the independent Gemini review, and final approval remain pending. No accessibility conformance claim is made without those checks.
