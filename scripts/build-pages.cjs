// Run with Node 18+ from any directory. The checked-in output is served by GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const strings = require('../i18n.js');
const towns = require('../municipios.js');
const barrios = require('./barrios.json');
const template = fs.readFileSync(path.join(__dirname, 'map.html.in'), 'utf8');
const site = 'https://l-velazquez.com/inundacionespr/';
const { slug, shareImage } = require('./share.cjs');
const urls = new Set();

function write(file, content) {
    const target = path.resolve(__dirname, '..', file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
}

function metadata(lang, url, es, en, title, description, town) {
    const image = site + shareImage(lang, town);
    if (!fs.existsSync(path.resolve(__dirname, '..', shareImage(lang, town)))) {
        throw Error('Missing ' + shareImage(lang, town) + ': run node scripts/build-share-images.cjs');
    }
    const area = town ? town + ', Puerto Rico' : 'Puerto Rico';
    const alt = lang === 'es'
        ? `Mapa satelital de las zonas inundables de FEMA en ${area}`
        : `Satellite map of FEMA flood zones in ${area}`;
    const schema = {
        '@context': 'https://schema.org', '@type': 'Map', name: title, description,
        url, inLanguage: lang, image, spatialCoverage: {
            '@type': 'Place', name: town ? town + ', Puerto Rico' : 'Puerto Rico'
        }
    };
    return `<title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="es" href="${es}">
    <link rel="alternate" hreflang="en" href="${en}">
    <link rel="alternate" hreflang="x-default" href="${es}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${strings[lang].title}">
    <meta property="og:locale" content="${lang === 'es' ? 'es_PR' : 'en_US'}">
    <meta property="og:locale:alternate" content="${lang === 'es' ? 'en_US' : 'es_PR'}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:secure_url" content="${image}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${alt}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${alt}">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function guide(lang, town, heading) {
    const en = lang === 'en';
    const choose = (es, english) => en ? english : es;
    const places = town ? `
        <a href="../">${choose('Mapa de Puerto Rico', 'Puerto Rico map')}</a>
        <h2>${heading}</h2>
        <p>${choose('Elige un barrio para acercar el mapa. El punto de referencia del Censo solo sirve para orientarte. Toca tu propiedad para consultar su zona.',
            'Choose a barrio to zoom in. The Census reference point is for navigation only. Tap your property to check its zone.')}</p>
        <div class="places">${barrios[town].map(([name, x, y]) =>
            `<button type="button" data-center="${x},${y}">${name}</button>`).join('\n')}</div>
        <p><a href="https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2024.html">${choose('Oficina del Censo', 'U.S. Census Bureau')} · Gazetteer 2024</a></p>`
        : `<h2>${choose('Mapa de zonas inundables de Puerto Rico', 'Puerto Rico flood zone map')}</h2>
        <details><summary>${choose('Buscar por municipio', 'Browse by municipality')}</summary>
        <nav class="places">${towns.map(([name]) => `<a href="${slug(name)}/">${name}</a>`).join('\n')}</nav></details>`;
    const questions = en ? [
        ['How do I check my home’s flood zone?', 'Search for your street and municipality. Zoom in and tap the building on the satellite view. Check that the search marker actually matches the property.'],
        ['What does Zone AE mean?', 'FEMA maps a 1% annual chance of flooding here and has determined a base flood elevation. The elevation is a water surface level, not the depth inside a building.'],
        ['What does Zone X mean?', 'Shaded X generally indicates moderate risk. Unshaded X indicates minimal mapped risk. Flooding is still possible in either area.']
    ] : [
        ['¿Cómo saber si mi casa está en una zona inundable?', 'Busca la calle y el municipio. Acerca la vista de satélite y toca el edificio. Verifica que el marcador de la búsqueda coincida con la propiedad.'],
        ['¿Qué significa la zona AE?', 'FEMA identifica una probabilidad anual de inundación del 1% y ha determinado la elevación de inundación base. Esa elevación indica el nivel del agua, no la profundidad dentro de la casa.'],
        ['¿Qué significa la zona X?', 'La zona X sombreada suele indicar riesgo moderado. La zona X sin sombrear indica riesgo mínimo según el mapa. En ambas puede haber inundaciones.']
    ];
    return places.trim() + `<p>${choose('Este mapa usa datos de FEMA de 2021. Para ver el mapa oficial vigente, consulta el', 'This map uses 2021 FEMA data. For the current official map, visit the')} <a href="https://msc.fema.gov/portal/home">FEMA Map Service Center</a>.</p>` +
        questions.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n') +
        strings[lang].aboutHtml.trim();
}

function build(lang, town) {
    const english = lang === 'en';
    const local = town ? slug(town) + '/' : '';
    const dir = (english ? 'en/' : '') + local;
    const url = site + dir;
    const root = '../'.repeat(dir.split('/').length - 1);
    const area = town ? town + ', Puerto Rico' : 'Puerto Rico';
    const heading = town ? (english ? town + ' flood zones' : 'Zonas inundables en ' + town) : strings[lang].title;
    const title = english ? `${area} Flood Zone Map | FEMA Data` : `Mapa de zonas inundables en ${area} | Datos de FEMA`;
    const description = english
        ? `Search an address in ${area} to explore FEMA’s 2021 flood zones. Learn what AE and X mean and where to check the current official map.`
        : `Busca una dirección en ${area} y consulta las zonas inundables según datos de FEMA de 2021. Conoce las zonas AE y X y dónde ver el mapa oficial vigente.`;
    const fields = {
        lang, town, heading, root, guide: english ? 'Guide' : 'Guía',
        alternate: root + (english ? '' : 'en/') + local,
        language: english ? 'Español' : 'English', switch: english ? 'ES' : 'EN',
        head: metadata(lang, url, site + local, site + 'en/' + local, title, description, town),
        content: guide(lang, town, heading)
    };
    const translate = key => {
        if (!(key in strings[lang])) throw Error(key);
        return strings[lang][key];
    };
    const html = template.replace(/{{(\w+)}}/g, (_, key) => fields[key])
        .replace(/ data-i18n="(\w+)">[^<]*/g, (_, key) => '>' + translate(key))
        .replace(/ data-i18n-(aria|placeholder)="(\w+)" (aria-label|placeholder)="[^"]*"/g,
            (_, type, key, attr) => ' ' + attr + '="' + translate(key) + '"');
    if (urls.has(url) || html.includes('data-i18n') || html.includes('{{')) throw Error(url);
    urls.add(url);
    write(dir + 'index.html', html);
}

for (const lang of ['es', 'en']) {
    build(lang, '');
    for (const [town] of towns) build(lang, town);
}
if (urls.size !== 158) throw Error('Expected 79 pages per language');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /inundacionespr/\n\nSitemap: ${site}sitemap.xml\n`);
