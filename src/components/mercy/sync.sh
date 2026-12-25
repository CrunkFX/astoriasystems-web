#!/bin/sh
# Übernimmt den gebauten Stand aus dem Mercy-UI-Repo (Standard: ../mercy-ui neben diesem Repo).
set -e
cd "$(dirname "$0")/../../.."
q="${1:-../mercy-ui}/dist"
cp "$q/mercy.css" "$q/mercy.js" "$q/mercy-charts.js" "$q/mercy-ui.zip" "$q/mercy-ui-skill.zip" "$q/instructions.md" public/mercy-ui/
cp "$q/examples.json" src/data/mercyExamples.json
