// === TRANSLATIONS (Spanish default, English secondary) ===
const STRINGS = {
    es: {
        pageTitle: 'Riesgo de Inundación PR',
        loading: 'Cargando datos…',
        loadError: 'No se pudieron cargar los datos de inundación. Recarga la página.',
        title: 'Riesgo de Inundación PR',
        about: 'Acerca de',
        subtitle: 'Busca una dirección para ver su zona de inundación de FEMA.',
        searchPlaceholder: 'Busca un pueblo o calle…',
        searchButton: 'Buscar',
        toggleDetails: 'Mostrar u ocultar detalles',
        close: 'Cerrar',
        searching: 'Buscando…',
        noResults: 'No se encontraron resultados.',
        searchError: 'Error al buscar. Intenta de nuevo.',
        searchResults: 'Resultados',
        chooseResult: 'Varios lugares coinciden. Elige uno:',
        townLabel: 'Municipio',
        townHint: 'Un municipio tiene muchas zonas. Toca un punto en el mapa o busca una calle para ver su zona de inundación.',
        basemapMap: 'Mapa',
        basemapSatellite: 'Satélite',
        layers: 'Capas y leyenda',
        colorBy: 'Colorear por',
        colorRisk: 'Nivel de riesgo',
        colorBfe: 'Elevación (BFE)',
        tier5: 'Extremo — costero (VE) o cauce mayor',
        tier4: 'Alto — 1% anual (AE)',
        tier3: 'Elevado — 1% anual (A, AO, AH)',
        tier2: 'Moderado — 0.2% anual (X sombreada)',
        zoneDLegend: 'No determinado (D)',
        floodwayLegend: 'Cauce mayor (borde azul)',
        bfeTitle: 'Elevación de inundación base (pies)',
        bfeExplain: 'Altura que alcanzaría el agua en una inundación de 1% anual, en pies sobre el nivel medio del mar. No indica peligro por sí sola: compárala con la elevación del terreno o del piso de tu propiedad.',
        bfeNoData: 'Zona de alto riesgo sin BFE en estos datos',
        disclaimer: 'Las áreas sin color tienen riesgo mínimo según FEMA, no cero. Lluvias intensas y escorrentía pueden inundar cualquier lugar.',

        // Zone result / popup
        zone: 'Zona',
        chance30: 'Probabilidad de inundarse en 30 años',
        annualChance: 'Probabilidad anual',
        bfe: 'Elevación de inundación base',
        depth: 'Profundidad esperada',
        riskIndex: 'Índice de riesgo (no oficial)',
        floodwayWarning: 'Cauce mayor: canal del río y terrenos adyacentes que deben mantenerse libres. Construir aquí está muy restringido.',
        insuranceRequired: 'Si tienes una hipoteca respaldada por el gobierno federal, el seguro de inundación es obligatorio en esta zona.',
        insuranceRecommended: 'El seguro de inundación no es obligatorio aquí, pero más del 20% de las reclamaciones a FEMA vienen de fuera de las zonas de alto riesgo.',
        officialMap: 'Ver mapa oficial de FEMA',
        noZoneTitle: 'Sin zona de FEMA en este punto',
        noZoneDesc: 'Este punto no cae dentro de ninguna zona de los mapas de FEMA (puede estar en el agua o fuera del área estudiada).',
        aboveMsl: 'pies sobre el nivel del mar',
        feet: 'pies',

        zones: {
            VE:      ['Costera de alto riesgo', 'Inundación por marejada ciclónica con olas de 3 pies o más. Es la zona más peligrosa.'],
            AE:      ['Alto riesgo (estudio detallado)', 'Se espera inundación en una tormenta con 1% de probabilidad anual (la "inundación de 100 años").'],
            A:       ['Alto riesgo (estudio aproximado)', 'Se espera inundación con 1% de probabilidad anual. FEMA no calculó la elevación del agua aquí.'],
            AO:      ['Alto riesgo (flujo poco profundo)', 'Inundación de 1% anual con flujo laminar de 1 a 3 pies, usualmente en laderas.'],
            AH:      ['Alto riesgo (encharcamiento)', 'Inundación de 1% anual con agua estancada de 1 a 3 pies.'],
            A99:     ['Alto riesgo (protección en construcción)', 'Zona de 1% anual que estará protegida por un dique o sistema federal aún en construcción.'],
            X_SHADED:['Riesgo moderado', 'Inundación con 0.2% de probabilidad anual (la "inundación de 500 años"), o de 1% con menos de 1 pie de profundidad.'],
            X:       ['Riesgo mínimo', 'Fuera de las zonas de 1% y 0.2% anual. El riesgo es bajo, pero no cero.'],
            D:       ['Riesgo no determinado', 'Puede haber riesgo de inundación, pero FEMA no lo ha estudiado.'],
        },

        aboutHtml: `
            <h2>Acerca de este mapa</h2>
            <p>Este mapa muestra las zonas de riesgo de inundación de FEMA en Puerto Rico para ayudarte a entender el riesgo de un lugar. <strong>No es un documento oficial</strong> y no debe usarse para seguros, permisos o determinaciones legales. Para eso, consulta el <a href="https://msc.fema.gov/portal/home" target="_blank" rel="noopener">Map Service Center de FEMA</a> o la <a href="https://jp.pr.gov/" target="_blank" rel="noopener">Junta de Planificación</a>.</p>

            <h3>Datos</h3>
            <p>Federal Emergency Management Agency (FEMA), <em>National Flood Hazard Layer (NFHL)</em> para Puerto Rico, publicado el 16 de diciembre de 2021 (DFIRM 72000C). Los mapas oficiales vigentes pueden ser más recientes.</p>

            <h3>Qué significan los colores</h3>
            <ul>
                <li><strong>Zonas A y V</strong> (rojo/naranja): 1% de probabilidad de inundación cada año, alrededor de 26% en 30 años. Son las "Áreas Especiales de Riesgo de Inundación".</li>
                <li><strong>Zona X sombreada</strong> (amarillo): 0.2% de probabilidad anual.</li>
                <li><strong>Zona X sin sombrear</strong> (sin color): riesgo mínimo, pero no cero.</li>
                <li><strong>Borde azul</strong>: cauce mayor (floodway), el canal del río que debe mantenerse libre.</li>
            </ul>

            <h3>Índice de riesgo</h3>
            <p>El "índice de riesgo" del 0 al 10 es un cálculo propio de este sitio, <strong>no una clasificación de FEMA</strong>. Parte de un valor base por tipo de zona (VE 9.5, AE 7.5, AO 7.0, AH 6.5, A 6.0, A99 4.5, X 0.2% 3.0, X mínimo 1.0) y suma puntos si es cauce mayor (+2), según la profundidad esperada (hasta +2) y según la elevación de inundación base (hasta +0.5). Sirve para ordenar zonas, no para medir daños.</p>

            <h3>Elevación de inundación base (BFE)</h3>
            <p>Es la altura que alcanzaría el agua durante una inundación de 1% anual, medida en pies sobre el nivel medio del mar. Una BFE alta o baja no es más o menos peligrosa por sí sola: lo importante es cuánto más baja que la BFE está la tierra o el piso de tu propiedad. Solo 1,325 zonas tienen BFE en estos datos.</p>

            <h3>Limitaciones</h3>
            <ul>
                <li>No incluye inundaciones repentinas por lluvia intensa, escorrentía urbana ni drenajes tapados.</li>
                <li>No modela marejada ciclónica más allá de las zonas VE, ni el aumento del nivel del mar.</li>
                <li>No conoce la elevación de tu casa ni de tu calle.</li>
                <li>Los límites de las zonas se simplificaron para el mapa; cerca de un borde, verifica con el mapa oficial.</li>
            </ul>

            <p class="about-footer">Búsqueda de direcciones: Photon (komoot) y OpenStreetMap Nominatim; límites municipales de OpenStreetMap. Mapa base: OpenFreeMap, © OpenMapTiles, © colaboradores de OpenStreetMap; satélite: Esri.</p>
        `,
    },

    en: {
        pageTitle: 'Puerto Rico Flood Risk',
        loading: 'Loading data…',
        loadError: 'Could not load flood data. Please reload the page.',
        title: 'Flood Risk PR',
        about: 'About',
        subtitle: 'Search an address to see its FEMA flood zone.',
        searchPlaceholder: 'Search a town or street…',
        searchButton: 'Search',
        toggleDetails: 'Show or hide details',
        close: 'Close',
        searching: 'Searching…',
        noResults: 'No results found.',
        searchError: 'Search failed. Please try again.',
        searchResults: 'Results',
        chooseResult: 'Several places match. Pick one:',
        townLabel: 'Municipality',
        townHint: 'A municipality has many zones. Tap a spot on the map or search a street to see its flood zone.',
        basemapMap: 'Map',
        basemapSatellite: 'Satellite',
        layers: 'Layers and legend',
        colorBy: 'Color by',
        colorRisk: 'Risk level',
        colorBfe: 'Elevation (BFE)',
        tier5: 'Extreme — coastal (VE) or floodway',
        tier4: 'High — 1% annual (AE)',
        tier3: 'Elevated — 1% annual (A, AO, AH)',
        tier2: 'Moderate — 0.2% annual (shaded X)',
        zoneDLegend: 'Undetermined (D)',
        floodwayLegend: 'Floodway (blue outline)',
        bfeTitle: 'Base Flood Elevation (ft)',
        bfeExplain: 'Height floodwater would reach in a 1%-annual-chance flood, in feet above mean sea level. It does not indicate danger by itself: compare it to the ground or floor elevation of your property.',
        bfeNoData: 'High-risk zone with no BFE in this data',
        disclaimer: 'Uncolored areas have minimal risk according to FEMA, not zero. Heavy rain and runoff can flood anywhere.',

        zone: 'Zone',
        chance30: 'Chance of flooding over 30 years',
        annualChance: 'Annual chance',
        bfe: 'Base flood elevation',
        depth: 'Expected depth',
        riskIndex: 'Risk index (unofficial)',
        floodwayWarning: 'Floodway: the river channel and adjacent land that must be kept clear. Building here is heavily restricted.',
        insuranceRequired: 'If you have a federally backed mortgage, flood insurance is required in this zone.',
        insuranceRecommended: 'Flood insurance is not required here, but over 20% of FEMA flood claims come from outside high-risk zones.',
        officialMap: 'View official FEMA map',
        noZoneTitle: 'No FEMA zone at this point',
        noZoneDesc: 'This point is not inside any FEMA mapped zone (it may be in the water or outside the studied area).',
        aboveMsl: 'ft above sea level',
        feet: 'ft',

        zones: {
            VE:      ['Coastal high hazard', 'Flooding from storm surge with waves of 3 feet or more. The most dangerous zone.'],
            AE:      ['High risk (detailed study)', 'Flooding expected in a storm with a 1% annual chance (the "100-year flood").'],
            A:       ['High risk (approximate study)', 'Flooding expected with a 1% annual chance. FEMA did not calculate the water elevation here.'],
            AO:      ['High risk (shallow flow)', '1%-annual-chance sheet flow of 1 to 3 feet, usually on slopes.'],
            AH:      ['High risk (ponding)', '1%-annual-chance ponding of 1 to 3 feet.'],
            A99:     ['High risk (protection under construction)', '1%-annual-chance zone that will be protected by a federal levee or system still under construction.'],
            X_SHADED:['Moderate risk', 'Flooding with a 0.2% annual chance (the "500-year flood"), or 1% chance with less than 1 foot of depth.'],
            X:       ['Minimal risk', 'Outside the 1% and 0.2% annual-chance zones. Risk is low, but not zero.'],
            D:       ['Undetermined risk', 'Flood risk is possible but FEMA has not studied it.'],
        },

        aboutHtml: `
            <h2>About this map</h2>
            <p>This map shows FEMA flood hazard zones in Puerto Rico to help you understand the risk at a location. <strong>It is not an official document</strong> and must not be used for insurance, permits, or legal determinations. For those, use the <a href="https://msc.fema.gov/portal/home" target="_blank" rel="noopener">FEMA Map Service Center</a> or the <a href="https://jp.pr.gov/" target="_blank" rel="noopener">Puerto Rico Planning Board</a>.</p>

            <h3>Data</h3>
            <p>Federal Emergency Management Agency (FEMA), <em>National Flood Hazard Layer (NFHL)</em> for Puerto Rico, published December 16, 2021 (DFIRM 72000C). Current official maps may be newer.</p>

            <h3>What the colors mean</h3>
            <ul>
                <li><strong>A and V zones</strong> (red/orange): 1% chance of flooding each year, about 26% over 30 years. These are "Special Flood Hazard Areas".</li>
                <li><strong>Shaded Zone X</strong> (yellow): 0.2% annual chance.</li>
                <li><strong>Unshaded Zone X</strong> (no color): minimal risk, but not zero.</li>
                <li><strong>Blue outline</strong>: floodway, the river channel that must be kept clear.</li>
            </ul>

            <h3>Risk index</h3>
            <p>The 0–10 "risk index" is this site's own calculation, <strong>not a FEMA rating</strong>. It starts from a base value per zone type (VE 9.5, AE 7.5, AO 7.0, AH 6.5, A 6.0, A99 4.5, X 0.2% 3.0, minimal X 1.0) and adds points for floodways (+2), expected depth (up to +2), and base flood elevation (up to +0.5). It is meant for ranking zones, not measuring damage.</p>

            <h3>Base Flood Elevation (BFE)</h3>
            <p>The height floodwater would reach during a 1%-annual-chance flood, in feet above mean sea level. A high or low BFE is not more or less dangerous by itself: what matters is how far below the BFE your ground or floor sits. Only 1,325 zones have a BFE in this data.</p>

            <h3>Limitations</h3>
            <ul>
                <li>Does not include flash flooding from heavy rain, urban runoff, or blocked drainage.</li>
                <li>Does not model storm surge beyond VE zones, or sea level rise.</li>
                <li>Does not know the elevation of your home or street.</li>
                <li>Zone boundaries were simplified for the map; near an edge, check the official map.</li>
            </ul>

            <p class="about-footer">Address search: Photon (komoot) and OpenStreetMap Nominatim; municipal boundaries from OpenStreetMap. Basemap: OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors; satellite: Esri.</p>
        `,
    },
};

let currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'es';

function t(key) {
    return STRINGS[currentLang][key] ?? STRINGS.es[key] ?? key;
}

// Apply translations to all tagged elements
function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });

    document.getElementById('about-content').innerHTML = t('aboutHtml');

    // Button shows the language you can switch TO
    const langBtn = document.getElementById('btn-lang');
    langBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';
    langBtn.setAttribute('aria-label', currentLang === 'es' ? 'English' : 'Español');
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    applyTranslations();
}
