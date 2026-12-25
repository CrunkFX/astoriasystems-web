#!/bin/sh
# Übernimmt den gebauten Stand aus dem Mercy-UI-Repo (Standard: ../mercy-ui neben diesem Repo).
set -e
cd "$(dirname "$0")/../../.."
q="${1:-../mercy-ui}/dist"
cp "$q/mercy.css" "$q/mercy.js" "$q/mercy-charts.js" "$q/mercy-ui.zip" "$q/mercy-ui-skill.zip" "$q/instructions.md" public/mercy-ui/
cp "$q/examples.json" src/data/mercyExamples.json
# Kennung an den Adressen: Browser laden nach einem Update sofort die neuen Dateien statt der alten aus dem Cache.
v=$(cat public/mercy-ui/* | sha256sum | cut -c1-8)
sed -i -E "s/\?v=[0-9a-f]+/?v=$v/g" src/components/mercy/MercyUi.astro src/components/mercy/MercyDemo.astro src/data/mercyExamples.ts
