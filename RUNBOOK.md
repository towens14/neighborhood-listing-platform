# Production Operations Runbook

Project: Oakridge Residences | Tavia Owens

## 1. Service endpoints and deployment status

| Service | Docker host | Public routing |
| --- | --- | --- |
| Frontend | http://localhost:8080 | HTTPS reverse proxy to port 8080 |
| REST API | http://localhost:5000/api | Same-origin /api via NGINX; direct API bind is localhost only |
| Health check | http://localhost:5000/health | Internal/operator access only |

The existing Next.js/Vercel site is a separate deployment, not evidence that this Docker stack is hosted. Record the assigned staging HTTPS URL here after a cloud owner provisions and verifies it. No live cloud VM is assumed.

## 2. First deployment and standard updates

On a dedicated Ubuntu 24.04 staging VM, install Docker Engine and the Compose plugin from Docker's official packages. Enable HTTPS through a reverse proxy, restrict SSH to authorized operators, and never expose PostgreSQL or Redis publicly. Before deployment:

```bash
git clone https://github.com/towens14/neighborhood-listing-platform.git
cd neighborhood-listing-platform
cp .env.example .env
chmod 600 .env
openssl rand -hex 32
```

Set unique PostgreSQL and admin credentials in .env; DATABASE_URL must match the database credentials. Set the authorized RESO endpoint, actual HTTPS frontend URL, and CHAOS_TEST_MODE=false. Do not commit .env. Deploy:

```bash
docker compose -f docker-compose.prod.yml up --build -d --wait
curl -fsS http://localhost:5000/health
curl -fsS http://localhost:8080/api/properties
docker compose -f docker-compose.prod.yml ps
```

Use a reviewed, green-CI main commit. Record the SHA and take a backup before updates.

```bash
git checkout main
git pull --ff-only origin main
docker compose -f docker-compose.prod.yml up --build -d --wait
curl -fsS http://localhost:5000/health
```

Compose rebuild may briefly interrupt service. Perform in a maintenance window; review API logs and verify the listing UI, filters, and sponsor CTA. Do not remove volumes during an update.

## 3. Manual MLS sync

Use a configured admin API key without exposing it in logs or shell history.

```bash
read -rs -p 'Admin API key: ' ADMIN_KEY; echo
curl -fsS -X POST http://localhost:5000/api/admin/trigger-sync \
  -H "x-admin-api-key: $ADMIN_KEY"
unset ADMIN_KEY
docker compose -f docker-compose.prod.yml logs --tail=100 api
```

Expect HTTP 202 with jobId; the current worker verifies upstream reachability and retries failures, not full live MLS ingestion. Three total attempts use a two-second exponential backoff. Investigate repeated failures before requeuing.

## 4. Database backup and disaster recovery

Take a timestamped backup from the environment-configured PostgreSQL container; never put passwords in commands or commit backups.

```bash
umask 077
mkdir -p backups
backup="backups/backup_$(date -u +%Y%m%dT%H%M%SZ).sql"
docker compose -f docker-compose.prod.yml exec -T db sh -c \
  'pg_dump --no-owner --no-privileges -U "$POSTGRES_USER" "$POSTGRES_DB"' > "$backup"
test -s "$backup"
sha256sum "$backup" > "$backup.sha256"
```

Store encrypted backups off-host with restricted access and retention policy. Verify by restoring to a newly named scratch database; never import over a live database.

```bash
docker compose -f docker-compose.prod.yml exec -T db sh -c \
  'createdb -U "$POSTGRES_USER" oakridge_restore_check'
docker compose -f docker-compose.prod.yml exec -T db sh -c \
  'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d oakridge_restore_check' < "$backup"
docker compose -f docker-compose.prod.yml exec -T db sh -c \
  'psql -U "$POSTGRES_USER" -d oakridge_restore_check -c "SELECT count(*) FROM properties;"'
```

Compare table counts and representative records with the source. If recovery is required, pause writes, obtain operator approval, restore to a new database, validate, update DATABASE_URL to point to the recovered database, restart API, and smoke-test. Keep the original database intact until the recovery is accepted. CI tests the backup/restore with disposable data.

## 5. Emergency rollback

Identify the last green commit from Git history and deployment records. Preserve the current database and backup first. If a migration is incompatible, restore a tested backup to a new database as described above rather than blindly running older code.

```bash
git log -n 5 --oneline
git checkout --detach <LAST_KNOWN_GOOD_SHA>
docker compose -f docker-compose.prod.yml up --build -d --wait
curl -fsS http://localhost:5000/health
curl -fsS http://localhost:8080/api/properties
```

Confirm listing grid, keyboard navigation and sponsor CTA. Log rollback time, cause, commit, and verification. Return to reviewed main only after remediation succeeds. Never use down -v on the live server.

## 6. On-call and release checklist

- CI: build-and-audit green; require it and one approval before merging.
- Security: API runs as node; use disposable credentials on CI only.
- Chaos: see EVIDENCE.md and PR #25.
- Backups: verify restore and compare data before promoting.
- Public staging: verify HTTPS, 1/2/3 columns, and console errors on assigned host.
- Escalate unresolved incidents to team lead; do not change credentials or production data without authorization.
