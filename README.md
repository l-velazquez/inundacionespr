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
