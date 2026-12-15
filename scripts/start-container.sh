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

# De website start meteen (Render keurt de deploy pas goed als de poort open is).
# Zolang de Yivi-server bij een koude start nog schemes downloadt, wacht de API
# daar zelf op (zie yiviFetch in server/index.js).
exec node server/index.js
