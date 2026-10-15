#!/usr/bin/env bash
# Build the vector tiles served by the map.
# Requires: python3, tippecanoe (brew install tippecanoe)
set -euo pipefail
cd "$(dirname "$0")/.."

python3 scripts/extract_flood_data.py

# Keep only the attributes the app reads. Zoom 7–14; MapLibre overzooms past 14.
# No feature dropping: every flood zone must be present at every zoom.
tippecanoe \
  --force \
  --quiet \
  --output=data/flood_zones.pmtiles \
  --layer=flood \
  --minimum-zoom=7 \
  --maximum-zoom=14 \
  --no-feature-limit \
  --no-tile-size-limit \
  --detect-shared-borders \
  --simplification=4 \
  -y FLD_ZONE -y ZONE_SUBTY -y RISK_SCORE -y HAZARD_TIER -y IS_FLOODWAY \
  -y DEPTH_CLEAN -y BFE_CLEAN -y V_DATUM \
  build/flood_zones_enriched.geojson

ls -lh data/flood_zones.pmtiles
