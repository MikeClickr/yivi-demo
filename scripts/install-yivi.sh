#!/usr/bin/env bash
# Downloadt de Yivi-server (irmago) en controleert de checksum.
set -euo pipefail
VERSION=v1.7.2
cd "$(dirname "$0")/../bin"
case "$(uname -s)-$(uname -m)" in
  Darwin-arm64) ASSET=yivi-darwin-arm64 ;;
  Darwin-x86_64) ASSET=yivi-darwin-amd64 ;;
  Linux-x86_64) ASSET=yivi-linux-amd64 ;;
  Linux-aarch64) ASSET=yivi-linux-arm64 ;;
  *) echo "Onbekend platform"; exit 1 ;;
esac
BASE=https://github.com/privacybydesign/irmago/releases/download/$VERSION
curl -fsSL -o yivi "$BASE/$ASSET"
curl -fsSL -o SHA256SUMS "$BASE/SHA256SUMS"
EXPECTED=$(grep " $ASSET\$" SHA256SUMS | cut -d' ' -f1)
if command -v sha256sum >/dev/null; then ACTUAL=$(sha256sum yivi | cut -d' ' -f1); else ACTUAL=$(shasum -a 256 yivi | cut -d' ' -f1); fi
[ "$EXPECTED" = "$ACTUAL" ] || { echo "Checksum klopt niet!"; rm yivi; exit 1; }
chmod +x yivi
./yivi version
