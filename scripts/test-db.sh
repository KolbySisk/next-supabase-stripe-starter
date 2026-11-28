#!/usr/bin/env bash
# マイグレーションと RLS ポリシーを、使い捨てのローカル PostgreSQL で検証する。
# 本番・ステージングのデータベースには接続しない。架空データのみ使用。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
[ -x "$PGBIN/initdb" ] || PGBIN="$(dirname "$(command -v initdb)")"
DATA="$ROOT/.tmp/pgdata"
PORT="${TEST_PG_PORT:-54329}"
RUN_AS=()
if [ "$(id -u)" = "0" ]; then RUN_AS=(runuser -u postgres --); fi

rm -rf "$DATA" && mkdir -p "$DATA" "$ROOT/.tmp/sock"
[ "${#RUN_AS[@]}" -gt 0 ] && chown -R postgres "$ROOT/.tmp"
"${RUN_AS[@]}" "$PGBIN/initdb" -D "$DATA" -U postgres --auth=trust >/dev/null
"${RUN_AS[@]}" "$PGBIN/pg_ctl" -D "$DATA" -o "-p $PORT -k $ROOT/.tmp/sock -c listen_addresses=''" -w start >/dev/null
trap '"${RUN_AS[@]}" "$PGBIN/pg_ctl" -D "$DATA" -m fast stop >/dev/null' EXIT

PSQL=("$PGBIN/psql" -h "$ROOT/.tmp/sock" -p "$PORT" -U postgres -v ON_ERROR_STOP=1 -q -t -A)
"${PSQL[@]}" -c "create database dwc_test" postgres
"${PSQL[@]}" -d dwc_test -f "$ROOT/supabase/tests/00_supabase_stub.sql"
for f in "$ROOT"/supabase/migrations/*.sql; do
  echo "applying $(basename "$f")"
  "${PSQL[@]}" -d dwc_test -f "$f"
done
"${PSQL[@]}" -d dwc_test -f "$ROOT/supabase/seed.sql"
"${PSQL[@]}" -d dwc_test -f "$ROOT/supabase/tests/10_rls_and_integrity.sql" 2>&1 | grep -v '^\s*$' | sed 's/^psql:[^ ]* NOTICE:  /  /'
