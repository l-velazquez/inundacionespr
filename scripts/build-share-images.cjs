// Renders the 1200×630 link-preview images in share/ from scripts/share-card.html.
// Needs Node 18+ and Playwright: npm install --no-save playwright && npx playwright install chromium
// Usage: node scripts/build-share-images.cjs [town slug ...]   (no arguments renders all)
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const towns = require('../municipios.js');
const { slug, shareImage } = require('./share.cjs');

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.pmtiles': 'application/octet-stream' };

// MapLibre reads PMTiles with HTTP range requests, so serve the repo with Range support.
function serve() {
    const server = http.createServer((req, res) => {
        const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
        if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
            res.writeHead(404).end();
            return;
        }
        const size = fs.statSync(file).size;
        const headers = { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
        const range = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
        if (!range) {
            res.writeHead(200, { ...headers, 'Content-Length': size });
            fs.createReadStream(file).pipe(res);
            return;
        }
        const start = Number(range[1]);
        const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
        res.writeHead(206, { ...headers, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${size}` });
        fs.createReadStream(file, { start, end }).pipe(res);
    });
    return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function main() {
    const only = new Set(process.argv.slice(2));
    const jobs = [['', [-67.32, 17.86, -65.2, 18.57]], ...towns.map(([name, ...bbox]) => [name, bbox])]
        .filter(([name]) => !only.size || only.has(slug(name) || 'puerto-rico'));
    const server = await serve();
    const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
    page.on('pageerror', error => console.error(error));
    await page.goto(`http://127.0.0.1:${server.address().port}/scripts/share-card.html`);
    for (const [town, bbox] of jobs) {
        await page.evaluate(([bbox, town]) => window.frame(bbox, town), [bbox, town]);
        for (const lang of ['es', 'en']) {
            await page.evaluate(([lang, town]) => window.label(lang, town), [lang, town]);
            const file = path.join(root, shareImage(lang, town));
            fs.mkdirSync(path.dirname(file), { recursive: true });
            await page.screenshot({ path: file, type: 'jpeg', quality: 78, scale: 'css' });
            console.log(path.relative(root, file), Math.round(fs.statSync(file).size / 1024) + ' KB');
        }
    }
    await browser.close();
    server.close();
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
