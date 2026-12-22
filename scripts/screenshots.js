// Screenshots: serves the site locally, opens it as a phone and saves the README screenshots,
// then rewrites the README's screenshot table between its markers.
// Needs Playwright with Chromium: node scripts/screenshots.js
// Font Awesome is served from the @fortawesome/fontawesome-free package when it is installed,
// otherwise it loads from its CDN like the live site.
const fs = require('fs');
const http = require('http');
const path = require('path');
const {chromium} = require('playwright');

const root = path.join(__dirname, '..');
const site = path.join(root, 's3-static-website');
const outDir = path.join(root, 'screenshots');
const readme = path.join(root, 'README.md');

const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json',
    '.png': 'image/png', '.svg': 'image/svg+xml', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf'};

// A shopping list with some items already collected, as in everyday use
const SHOPPING_LIST = ['Turkish figs (try in July)', 'Mimolette (cheese)', 'Blackberries (try in August)',
    'Manchego (cheese)', 'Fruit / vegetable juice smoothie', 'Greek melons (try in June)', 'Broccoli', 'Pork sausages',
    'Fresh figs (try in June)'];
const COLLECTED = ['Blackberries (try in August)', 'Fruit / vegetable juice smoothie', 'Broccoli', 'Pork sausages'];

const SHOTS = [
    {file: 'main-swipe-interface.png', title: 'Main Swipe Interface', list: '',
        show: () => selectItem('Fresh figs (try in June)')},
    {file: 'search-and-database.png', title: 'Search and Database', list: '',
        show: () => showScreen('searchScreen')},
    {file: 'shopping-list.png', title: 'Shopping List', list: '',
        show: () => showScreen('shoppingScreen')},
    {file: 'cleaning-list.png', title: 'Spotless Shift (/?cleaning)', list: 'cleaning',
        show: () => showScreen('searchScreen')},
    {file: 'cooking-list.png', title: 'Mise en Place (/?cooking)', list: 'cooking',
        show: () => { showScreen('searchScreen'); const input = document.getElementById('searchInput'); input.value = '#gn'; handleSearch(); }}
];

function fontAwesomeDir() {
    try {
        return path.dirname(path.dirname(require.resolve('@fortawesome/fontawesome-free/package.json')));
    } catch (e) {
        return null;
    }
}

function serve(dir) {
    const server = http.createServer((req, res) => {
        const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        const file = path.join(dir, urlPath === '/' ? 'index.html' : urlPath);
        if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
            res.writeHead(404).end();
            return;
        }
        res.writeHead(200, {'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream'});
        fs.createReadStream(file).pipe(res);
    });
    return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

function updateReadme(shots) {
    const start = '<!-- screenshots:start -->';
    const end = '<!-- screenshots:end -->';
    const text = fs.readFileSync(readme, 'utf8');
    if (!text.includes(start) || !text.includes(end)) throw new Error(`README.md has no ${start} … ${end} section`);
    const cell = shot => `    <td><img src="screenshots/${shot.file}" width="250" alt="${shot.title}"><br><em>${shot.title}</em></td>`;
    const rows = [];
    for (let i = 0; i < shots.length; i += 3) {
        rows.push(['  <tr>', ...shots.slice(i, i + 3).map(cell), '  </tr>'].join('\n'));
    }
    const table = `${start}\n<table>\n${rows.join('\n')}\n</table>\n${end}`;
    fs.writeFileSync(readme, text.slice(0, text.indexOf(start)) + table + text.slice(text.indexOf(end) + end.length));
}

(async () => {
    const server = await serve(site);
    const base = `http://127.0.0.1:${server.address().port}/`;
    const faDir = fontAwesomeDir();
    const browser = await chromium.launch();
    fs.mkdirSync(outDir, {recursive: true});
    try {
        for (const shot of SHOTS) {
            // A phone screen; no service worker, so the cache never serves an older build
            const context = await browser.newContext({viewport: {width: 390, height: 664}, deviceScaleFactor: 3,
                isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'en-GB'});
            if (faDir) {
                await context.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/[^/]+\/(.*)$/, (route, request) => {
                    const rel = request.url().match(/font-awesome\/[^/]+\/(.*)$/)[1];
                    const file = path.join(faDir, 'fontawesome-free', rel);
                    route.fulfill({path: file, contentType: TYPES[path.extname(file)] || 'application/octet-stream'});
                });
            }
            await context.addInitScript(({list, shoppingList, collected}) => {
                // The same recommendation on every run
                let seed = 42;
                Math.random = () => {
                    seed = (seed * 1664525 + 1013904223) % 4294967296;
                    return seed / 4294967296;
                };
                if (!sessionStorage.getItem('seeded')) {
                    sessionStorage.setItem('seeded', '1');
                    localStorage.clear();
                    if (!list) {
                        localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
                        localStorage.setItem('collectedItems', JSON.stringify(collected));
                    }
                }
            }, {list: shot.list, shoppingList: SHOPPING_LIST, collected: COLLECTED});
            const page = await context.newPage();
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.goto(base + (shot.list ? `?${shot.list}` : ''), {waitUntil: 'networkidle'});
            await page.evaluate(shot.show);
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(300);
            if (errors.length > 0) throw new Error(`${shot.file}: ${errors.join('; ')}`);
            await page.screenshot({path: path.join(outDir, shot.file)});
            console.log(`screenshots/${shot.file}`);
            await context.close();
        }
    } finally {
        await browser.close();
        server.close();
    }
    updateReadme(SHOTS);
    console.log('README.md screenshots updated');
})().catch(error => {
    console.error(error);
    process.exit(1);
});
