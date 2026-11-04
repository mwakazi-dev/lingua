#!/usr/bin/env bash
# Open Lingua on a booted (or bootable) iOS Simulator via simctl.
# Useful when Simulator.app is missing and Expo's `i` shortcut cannot open a UI.
set -euo pipefail

BUNDLE_ID="com.johnson-mwakazi.lingua"

pick_udid() {
  local booted
  booted="$(xcrun simctl list devices booted | awk -F '[()]' '/iPhone/{print $2; exit}')"
  if [[ -n "${booted}" ]]; then
    echo "$booted"
    return
  fi
  xcrun simctl list devices available | awk -F '[()]' '/iPhone 17 \(/{print $2; exit}'
}

UDID="$(pick_udid)"
if [[ -z "${UDID}" ]]; then
  echo "No iPhone simulator found. Install an iOS runtime in Xcode → Settings → Components."
  exit 1
fi

xcrun simctl boot "$UDID" >/dev/null 2>&1 || true
xcrun simctl launch "$UDID" "$BUNDLE_ID"
echo "Launched $BUNDLE_ID on $UDID"
echo "Keep Metro running: npx expo start --dev-client"
