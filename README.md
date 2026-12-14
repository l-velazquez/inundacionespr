# Puerto Rico Flood Hazard Map

![Flood Risk Map of Puerto Rico](flood_risk_map_cristal_puerto_rico.png)

This is an interactive map visualizing flood hazard areas in Puerto Rico.

## Data Sources

- **Base Map:** OpenFreeMap vector tiles (OpenStreetMap data, drawn without labels) and Esri World Imagery (satellite)
- **Flood Hazard Areas:**
  Federal Emergency Management Agency (FEMA). (2021, December 16). _National Flood Hazard Layer (NFHL) for Puerto Rico Territory-Wide_. Download here at [FEMA Puerto Rico Flood Map](https://hazards.fema.gov/femaportal/NFHL/Download/ProductsDownLoadServlet?DFIRMID=72000C&state=PUERTO%20RICO&county=PUERTO%20RICO%20TERRITORY-WIDE&fileName=72000C_20211216.zip "download")

---
  _(Alternatively, link to the main NFHL page if the direct download URL might change: [Flood Data Viewers and Geospatial Data](https://www.fema.gov/flood-maps/tools-resources/flood-map-products/national-flood-hazard-layer))_

## Technologies Used

- HTML, CSS, JavaScript
- Maplib.js (for interactive mapping)
- GeoJSON (for flood hazard data)
- QGIS (for data exploration)
- GitHub Pages (for hosting the map)
- Visual Studio Code (for development)
  
## Rebuilding the Map Data

The map loads flood zones as vector tiles (`data/flood_zones.pmtiles`) so the browser only downloads the area in view. To regenerate them after changing the source data or the risk-score logic:

```bash
brew install tippecanoe
./scripts/build_tiles.sh
```

This runs `scripts/extract_flood_data.py` (adds the risk index and cleaned fields to every FEMA zone, including Zone X) and then converts the result to PMTiles.

To preview locally, use a server that supports HTTP range requests (Python's `http.server` does not):

```bash
npx http-server -p 8080
```

## Building the bilingual site

Run `node scripts/build-pages.cjs` with Node 18 or later after editing
`scripts/map.html.in`, `scripts/build-pages.cjs`, `i18n.js`, `municipios.js` or
`scripts/barrios.json`. Commit the generated HTML and sitemap with the changes.
GitHub Pages serves these files directly. The generator's `site` constant sets
the public URL for canonical links, language alternates and sharing metadata.

### Link-preview images

Each page shares its own 1200×630 image from `share/<lang>/<town>.jpg`
(`puerto-rico.jpg` for the home pages). They show the town on Esri satellite
imagery with the FEMA zones, drawn by `scripts/share-card.html`. The page
build stops if one is missing. To redraw them after changing the card, the
flood tiles or the municipio list:

```bash
npm install --no-save playwright && npx playwright install chromium
node scripts/build-share-images.cjs            # all 79 places, both languages
node scripts/build-share-images.cjs san-juan   # or just some slugs
node scripts/build-pages.cjs
```

Town cards outline the selected municipio and dim neighboring land. The
generalized outlines in `scripts/share-boundaries.json` are for previews only.
To refresh them, download the Census Bureau's [2024 county cartographic
boundaries](https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_county_500k.zip)
and run GDAL from the project root with the ZIP in that directory:

```bash
ogr2ogr -overwrite -f GeoJSON -where "STATEFP='72'" -select NAME -t_srs EPSG:4326 \
  -lco COORDINATE_PRECISION=5 scripts/share-boundaries.json \
  /vsizip/cb_2024_us_county_500k.zip
```

Social networks cache previews. After changing an image, re-scrape the page
in Facebook's Sharing Debugger or LinkedIn's Post Inspector.

Barrio shortcuts use the U.S. Census Bureau's 2024 Gazetteer
[Puerto Rico county subdivisions](https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_gaz_cousubs_72.txt).
Join the first five GEOID digits to the
[county file](https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_gaz_counties_72.txt),
exclude undefined subdivisions, and store each name, INTPTLONG and INTPTLAT
under its municipality. These points position the camera only.

The project lives under /inundacionespr/. Crawlers only read /robots.txt at
the domain root. Merge the Sitemap line from the generated robots.txt into
the host's root file, preserving any existing rules. The sitemap can also
be submitted directly to Search Console after publication.
