#!/usr/bin/env bash
set -euo pipefail
echo "=== Non-root container users ==="
api_user=$(docker exec real_estate_api_prod whoami)
client_user=$(docker exec real_estate_client_prod whoami)
printf 'API: %s\nClient: %s\n' "$api_user" "$client_user"
test "$api_user" = node
test "$client_user" = nginx
echo "=== Security headers and blocked origin ==="
headers=$(curl -sSI -H 'Origin: https://evil-hacker-site.com' http://localhost:5000/api/properties | tr -d '\r')
printf '%s\n' "$headers"
grep -qi '^HTTP/.* 403' <<< "$headers"
grep -qi '^x-content-type-options: nosniff' <<< "$headers"
grep -qi '^x-frame-options: SAMEORIGIN' <<< "$headers"
! grep -qi '^x-powered-by:' <<< "$headers"
! grep -qi '^access-control-allow-origin:' <<< "$headers"
echo "=== Input sanitization ==="
curl -si 'http://localhost:5000/api/properties?minPrice=-500'
test "$(curl -s -o /dev/null -w '%{http_code}' 'http://localhost:5000/api/properties?minPrice=-500')" = 400
echo "=== Strict admin rate limit ==="
for i in {1..6}; do
  code=$(curl -s -o /dev/null -w '%{http_code}' -X POST http://localhost:5000/api/admin/trigger-sync)
  printf '%s\n' "$code"
  if [ "$i" -lt 6 ]; then test "$code" = 401; else test "$code" = 429; fi
done
echo "=== Public rate limiting ==="
for i in {1..105}; do curl -s -o /dev/null -w '%{http_code}\n' http://localhost:5000/api/properties; done > /tmp/hardening-status.txt
tail -n 5 /tmp/hardening-status.txt
test "$(tail -n 5 /tmp/hardening-status.txt | grep -c '^429$')" = 5
echo "All hardening checks passed."
