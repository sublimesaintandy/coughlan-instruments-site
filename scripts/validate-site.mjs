import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';

const root = process.cwd();
const read = (path) => readFile(resolve(root, path), 'utf8');
const exists = (path) => access(resolve(root, path));

const requiredFiles = [
  'index.html',
  'assets/site.css',
  'assets/site.js',
  'assets/product/radial-field-hero.webp',
  'assets/product/field-display-closeup.webp',
  'assets/product/orbit-closeup.webp',
  'assets/product/spatial-closeup.webp',
  'assets/radial-field-social-card.jpg',
  'contact/index.html',
  'privacy/index.html',
  'confirmed/index.html',
  'worker/src/index.js'
];
await Promise.all(requiredFiles.map(exists));

const html = await read('index.html');
const script = await read('assets/site.js');
const worker = await read('worker/src/index.js');

const orderedAnchors = ['id="top"', 'id="listen"', 'id="instrument"', 'id="development"', 'id="about"', 'id="register"'];
let lastPosition = -1;
for (const anchor of orderedAnchors) {
  const position = html.indexOf(anchor);
  assert.ok(position > lastPosition, `${anchor} is missing or out of order`);
  lastPosition = position;
}

assert.equal((html.match(/<audio\b/g) || []).length, 4, 'four audio previews are required');
assert.ok(!/<(?:audio|video)[^>]*\sautoplay(?:\s|=|>)/i.test(html), 'no media may autoplay');
assert.ok(/preload="metadata"/.test(html), 'audio must use metadata-only preload');
assert.ok(/type="checkbox"[^>]+required/.test(html), 'explicit required consent is missing');
assert.ok(/href="\/privacy\/"/.test(html) && /href="\/contact\/"/.test(html), 'privacy and contact links are required');
assert.ok(/og:image:width" content="1200"/.test(html) && /og:image:height" content="630"/.test(html), 'social-card dimensions are missing');
assert.ok(/Organization/.test(html) && /WebSite/.test(html), 'structured data is incomplete');
assert.ok(/audio_start/.test(script) && /registration_success/.test(script), 'privacy-conscious event hooks are incomplete');
assert.ok(/doubleOptinConfirmation/.test(worker), 'double-opt-in endpoint is missing');
assert.ok(!/data-review-only|video-placeholder/.test(html), 'review-only media must not be present');
assert.ok(/CONSENT_TEXT/.test(worker) && /CONSENT_VERSION/.test(worker), 'server-controlled consent configuration is missing');
assert.ok(/SUBSCRIBE_EMAIL_RATE_LIMITER/.test(worker) && /SUBSCRIBE_NETWORK_RATE_LIMITER/.test(worker), 'production rate protection is missing');
assert.ok(!/api-key['"]?\s*[:=]\s*['"][^'"\n]{8,}/i.test(html + script), 'possible client-side API key');

const sourcePaths = [...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)]
  .map((match) => match[1])
  .filter((path) => extname(path));
await Promise.all([...new Set(sourcePaths)].map((path) => exists(path.slice(1))));

console.log(`Validated ${requiredFiles.length} required files, ${sourcePaths.length} local asset references, page order, media, consent, metadata and secret boundaries.`);
