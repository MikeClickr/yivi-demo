#!/bin/sh
# Start Yivi-server + website in één container (bijv. op Render).
# De Yivi-server luistert alleen intern; de website stuurt /irma door.
set -e
export YIVI_PUBLIC_URL="${YIVI_PUBLIC_URL:-$RENDER_EXTERNAL_URL}"
if [ -z "$YIVI_PUBLIC_URL" ]; then
  echo "Zet YIVI_PUBLIC_URL op het publieke https-adres van deze site" >&2
  exit 1
fi
export YIVI_LISTEN_ADDR=127.0.0.1
node scripts/start-yivi.js &

# Wacht tot de Yivi-server klaar is (bij een koude start downloadt hij eerst de
# schemes). Pas daarna de website starten: Render stuurt bezoekers pas door
# zodra de website-poort open is, dus zo krijgt niemand een halve start te zien.
i=0
until curl -s -o /dev/null "http://127.0.0.1:${YIVI_PORT:-8088}/"; do
  i=$((i + 1))
  if [ "$i" -gt 120 ]; then echo "Yivi-server start niet" >&2; exit 1; fi
  sleep 1
done
echo "Yivi-server is klaar"
exec node server/index.js
