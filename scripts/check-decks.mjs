#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(SCRIPT_DIR, '..');
const DEFAULT_DECKS_DIR = path.join(PROJECT_ROOT, 'decks');
const DEFAULT_BUILTIN_FILE = path.join(PROJECT_ROOT, 'data', 'builtin-decks.js');
const DEFAULT_RANGES_FILE = path.join(PROJECT_ROOT, 'data', 'animal-ranges.json');
const DEFAULT_PHOTO_CACHE_FILE = path.join(SCRIPT_DIR, '.photo-cache.json');

const DECK_ALIASES = {
  monuments: 'landmarks'
};
const VALID_HABITAT_TYPES = new Set(['land', 'marine', 'both']);

const FILENAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/;
const COUNTRY_NUM_RE = /^\d{3}$/;
const CLOZE_GLOBAL_RE = /\[\[[^|\]]+\|[^\]]+\]\]/g;

const REQUIRED_FIELDS_COUNT = 6;
const MIN_CARDS_COUNT = 40;
const CONCURRENCY = 2;
const REQUEST_DELAY_MS = 500;
const REQUEST_TIMEOUT_MS = 10_000;
const RETRY_DEFAULT_MS = 3_000;
const MAX_RETRIES = 3;
const USER_AGENT = 'ZemepisnaHraDeckChecker/1.0 (Node.js ESM; educational geography game)';

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalizeDeckId(raw) {
  const low = raw.trim().toLowerCase();
  return DECK_ALIASES[low] || low;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractFilenameFromUrl(url) {
  if (!url) return '';
  const clean = String(url).split('?')[0].split('#')[0];
  const parts = clean.split('/');
  return parts[parts.length - 1] || '';
}

function isBadWikiImage(url, filename = '') {
  const urlFile = extractFilenameFromUrl(url);
  let combined = `${filename || ''} ${urlFile}`;
  try {
    combined = decodeURIComponent(combined);
  } catch {
    // Keep raw combined string if percent-decoding fails.
  }
  const low = combined.toLowerCase();

  if (/(collage|montage|koláž|kolaz|mosaik|mosaic|kompilace|composite|montáž|montaz)/i.test(low)) {
    return true;
  }
  if (/(\.svg(\.png)?(?:\s|$)|\.gif(?:\s|$)|\.ogv|\.webm|\.pdf|coa_|coat_of_arms|znak_|erb_|flag_of|vlajka|location_map|locator_map|range_map|distribution_map|commons-logo|wiki-logo|wikimedia-logo)/i.test(low)) {
    return true;
  }
  return false;
}

function parseRetryAfterMs(headerValue) {
  if (!headerValue) return RETRY_DEFAULT_MS;
  const seconds = Number(headerValue);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(Math.max(Math.round(seconds * 1000), 250), 15_000);
  }
  const dateMs = Date.parse(headerValue);
  if (Number.isFinite(dateMs)) {
    return Math.min(Math.max(dateMs - Date.now(), 250), 15_000);
  }
  return RETRY_DEFAULT_MS;
}

function printHelp() {
  console.log(`Použití: node scripts/check-decks.mjs [přepínače]

Přepínače:
  --photos                Ověří photoUrl nebo Wikipedia REST API (thumbnail.source bez koláží/SVG; u flags přeskakuje)
  --no-cache              Vynutí novou kontrolu všech fotek přes API (ignoruje lokální cache)
  --refresh-photos        Alias pro --no-cache
  --cache-file <cesta>    Cesta k souboru cache ověřených fotek (výchozí: scripts/.photo-cache.json)
  --deck <id>             Zkontroluje jen jeden vybraný balíček (např. world-cities, personalities, animals, czechia, landmarks, flags)
  --decks-dir <cesta>     Cesta ke složce s index.json a balíčky (výchozí: ../decks)
  --builtin-file <cesta>  Cesta k builtin-decks.js (výchozí: ../data/builtin-decks.js)
  --ranges-file <cesta>   Cesta k animal-ranges.json (výchozí: ../data/animal-ranges.json)
  --help, -h              Zobrazí tuto nápovědu`);
}

function parseArgs(argv) {
  const options = {
    photos: false,
    noCache: false,
    cacheFile: DEFAULT_PHOTO_CACHE_FILE,
    customCacheFile: false,
    deck: null,
    decksDir: DEFAULT_DECKS_DIR,
    customDecksDir: false,
    builtinFile: DEFAULT_BUILTIN_FILE,
    customBuiltinFile: false,
    rangesFile: DEFAULT_RANGES_FILE,
    help: false,
    error: null
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--photos') {
      options.photos = true;
    } else if (arg === '--no-cache' || arg === '--refresh-photos') {
      options.noCache = true;
    } else if (arg === '--cache-file') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        options.error = 'Chybí hodnota pro přepínač --cache-file.';
        return options;
      }
      options.cacheFile = path.resolve(next);
      options.customCacheFile = true;
      i += 1;
    } else if (arg.startsWith('--cache-file=')) {
      const value = arg.slice('--cache-file='.length);
      if (!value) {
        options.error = 'Chybí hodnota pro přepínač --cache-file.';
        return options;
      }
      options.cacheFile = path.resolve(value);
      options.customCacheFile = true;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--deck') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        options.error = 'Chybí hodnota pro přepínač --deck.';
        return options;
      }
      options.deck = normalizeDeckId(next);
      i += 1;
    } else if (arg.startsWith('--deck=')) {
      const value = arg.slice('--deck='.length);
      if (!value) {
        options.error = 'Chybí hodnota pro přepínač --deck.';
        return options;
      }
      options.deck = normalizeDeckId(value);
    } else if (arg === '--decks-dir') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        options.error = 'Chybí hodnota pro přepínač --decks-dir.';
        return options;
      }
      options.decksDir = path.resolve(next);
      options.customDecksDir = true;
      i += 1;
    } else if (arg.startsWith('--decks-dir=')) {
      const value = arg.slice('--decks-dir='.length);
      if (!value) {
        options.error = 'Chybí hodnota pro přepínač --decks-dir.';
        return options;
      }
      options.decksDir = path.resolve(value);
      options.customDecksDir = true;
    } else if (arg === '--builtin-file') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        options.error = 'Chybí hodnota pro přepínač --builtin-file.';
        return options;
      }
      options.builtinFile = path.resolve(next);
      options.customBuiltinFile = true;
      i += 1;
    } else if (arg.startsWith('--builtin-file=')) {
      const value = arg.slice('--builtin-file='.length);
      if (!value) {
        options.error = 'Chybí hodnota pro přepínač --builtin-file.';
        return options;
      }
      options.builtinFile = path.resolve(value);
      options.customBuiltinFile = true;
    } else if (arg === '--ranges-file') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        options.error = 'Chybí hodnota pro přepínač --ranges-file.';
        return options;
      }
      options.rangesFile = path.resolve(next);
      i += 1;
    } else if (arg.startsWith('--ranges-file=')) {
      const value = arg.slice('--ranges-file='.length);
      if (!value) {
        options.error = 'Chybí hodnota pro přepínač --ranges-file.';
        return options;
      }
      options.rangesFile = path.resolve(value);
    } else {
      options.error = `Neznámý přepínač: ${arg}`;
      return options;
    }
  }

  return options;
}

function validateRingAntimeridian(ring, label, errors) {
  if (!Array.isArray(ring) || ring.length < 4) {
    errors.push(`${label}: neplatný polygonový kruh (méně než 4 body).`);
    return;
  }
  for (let i = 1; i < ring.length; i += 1) {
    const prev = ring[i - 1];
    const curr = ring[i];
    if (!Array.isArray(prev) || !Array.isArray(curr)) continue;
    const prevLon = Number(prev[0]);
    const currLon = Number(curr[0]);
    if (Number.isFinite(prevLon) && Number.isFinite(currLon) && Math.abs(currLon - prevLon) > 180) {
      errors.push(`${label}: skok přes antimeridián (±180°) mezi lon ${prevLon} a ${currLon}.`);
      return;
    }
  }
}

function validateAnimalRangeGeoJson(geo, cardRef, errors) {
  if (!isPlainObject(geo)) {
    errors.push(`${cardRef}: chybí nebo je neplatný GeoJSON areál v animal-ranges.json.`);
    return;
  }
  if (geo.type === 'Polygon') {
    if (!Array.isArray(geo.coordinates) || geo.coordinates.length === 0) {
      errors.push(`${cardRef}: Polygon v animal-ranges.json nemá coordinates.`);
      return;
    }
    geo.coordinates.forEach((ring, idx) => {
      validateRingAntimeridian(ring, `${cardRef} (ring #${idx})`, errors);
    });
  } else if (geo.type === 'MultiPolygon') {
    if (!Array.isArray(geo.coordinates) || geo.coordinates.length === 0) {
      errors.push(`${cardRef}: MultiPolygon v animal-ranges.json nemá coordinates.`);
      return;
    }
    geo.coordinates.forEach((poly, pIdx) => {
      if (!Array.isArray(poly) || poly.length === 0) {
        errors.push(`${cardRef}: prázdný polygon #${pIdx} v animal-ranges.json.`);
        return;
      }
      poly.forEach((ring, rIdx) => {
        validateRingAntimeridian(ring, `${cardRef} (poly #${pIdx}, ring #${rIdx})`, errors);
      });
    });
  } else {
    errors.push(`${cardRef}: nepodporovaný typ GeoJSON v animal-ranges.json (${JSON.stringify(geo.type)}).`);
  }
}

function validateDeck(deck, seenDeckIds, extra = {}) {
  const errors = [];
  const categoryCounts = new Map();
  const isBuiltin = Boolean(extra.isBuiltin);
  const animalRanges = extra.animalRanges || null;

  if (!isPlainObject(deck)) {
    errors.push('Kořenová hodnota JSON musí být objekt.');
    return {
      deckId: null,
      shortName: null,
      fullName: null,
      mediaType: null,
      cards: [],
      categoryCounts,
      errors
    };
  }

  let deckId = null;
  if (!isNonEmptyString(deck.id)) {
    errors.push('Chybí nebo je prázdné pole "id".');
  } else {
    deckId = deck.id.trim();
    if (seenDeckIds.has(deckId)) {
      errors.push(`Duplicitní id balíčku "${deckId}" (už použito v souboru ${seenDeckIds.get(deckId)}).`);
    }
  }

  const shortName = isNonEmptyString(deck.shortName) ? deck.shortName.trim() : null;
  if (!shortName) {
    errors.push('Chybí nebo je prázdné pole "shortName".');
  }

  const fullName = isNonEmptyString(deck.fullName) ? deck.fullName.trim() : null;
  if (!fullName) {
    errors.push('Chybí nebo je prázdné pole "fullName".');
  }

  const mapType = isNonEmptyString(deck.mapType) ? deck.mapType.trim() : 'world';
  const requireCountryNum = mapType === 'world';
  const mediaType = isNonEmptyString(deck.mediaType) ? deck.mediaType.trim() : null;

  const fields = Array.isArray(deck.fields) ? deck.fields : null;
  if (!fields) {
    errors.push('Chybí pole "fields" nebo nejde o pole (Array).');
  } else {
    if (fields.length !== REQUIRED_FIELDS_COUNT) {
      errors.push(`Pole "fields" musí mít přesně ${REQUIRED_FIELDS_COUNT} položek (má ${fields.length}).`);
    }
    fields.forEach((field, idx) => {
      if (!isPlainObject(field)) {
        errors.push(`Pole fields[${idx}] musí být objekt.`);
      }
    });
  }

  const cards = Array.isArray(deck.cards) ? deck.cards : null;
  if (!cards) {
    errors.push('Chybí pole "cards" nebo nejde o pole (Array).');
    return { deckId, shortName, fullName, mediaType, cards: [], categoryCounts, errors };
  }

  if (cards.length < MIN_CARDS_COUNT) {
    errors.push(`Pole "cards" musí mít alespoň ${MIN_CARDS_COUNT} karet (má ${cards.length}).`);
  }

  const seenCardIds = new Set();

  cards.forEach((card, idx) => {
    const label = `Karta #${idx + 1}`;
    if (!isPlainObject(card)) {
      errors.push(`${label}: musí být objekt.`);
      return;
    }

    const cardId = isNonEmptyString(card.id) ? card.id.trim() : null;
    const cardRef = cardId ? `Karta "${cardId}"` : label;

    if (!cardId) {
      errors.push(`${label}: chybí nebo je prázdné "id".`);
    } else if (seenCardIds.has(cardId)) {
      errors.push(`${cardRef}: duplicitní "id" v rámci balíčku.`);
    } else {
      seenCardIds.add(cardId);
    }

    if (!isNonEmptyString(card.category)) {
      errors.push(`${cardRef}: chybí nebo je prázdné pole "category".`);
    } else {
      const cat = card.category.trim();
      categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);
    }

    if (requireCountryNum) {
      const cNum = card.countryNum ?? card.num;
      if (typeof cNum !== 'string' || !COUNTRY_NUM_RE.test(cNum)) {
        errors.push(`${cardRef}: "countryNum" musí být 3místný číselný řetězec (má ${JSON.stringify(cNum)}).`);
      }
    }

    const cardTitle = Array.isArray(card.rows) && isNonEmptyString(card.rows[0]) ? card.rows[0].trim() : '';

    if (!Array.isArray(card.rows)) {
      errors.push(`${cardRef}: pole "rows" musí být pole (Array).`);
    } else {
      if (card.rows.length !== REQUIRED_FIELDS_COUNT) {
        errors.push(`${cardRef}: pole "rows" musí mít přesně ${REQUIRED_FIELDS_COUNT} položek (má ${card.rows.length}).`);
      }

      card.rows.forEach((value, rowIdx) => {
        if (!isNonEmptyString(value)) {
          errors.push(`${cardRef}: rows[${rowIdx}] musí být neprázdný řetězec.`);
        } else if (fields && isPlainObject(fields[rowIdx]) && fields[rowIdx].cloze === true) {
          const clozeSource = isBuiltin && isPlainObject(card.fact) && isNonEmptyString(card.fact.raw)
            ? card.fact.raw
            : value;
          const matches = clozeSource.match(CLOZE_GLOBAL_RE) || [];
          if (matches.length !== 1) {
            errors.push(`${cardRef}: rows[${rowIdx}] (cloze pole) musí obsahovat přesně jeden vzor [[odpověď|nápověda]] (nalezeno: ${matches.length}).`);
          }
          const outsideText = clozeSource.replace(CLOZE_GLOBAL_RE, ' ');
          if (cardTitle && outsideText.toLowerCase().includes(cardTitle.toLowerCase())) {
            errors.push(`${cardRef}: rows[${rowIdx}] (cloze pole) prozrazuje název karty "${cardTitle}" v okolním textu.`);
          }
        }
      });
    }

    if (typeof card.lat !== 'number' || !Number.isFinite(card.lat)) {
      errors.push(`${cardRef}: neplatná hodnota "lat" (očekává se konečné číslo).`);
    } else if (card.lat < -90 || card.lat > 90) {
      errors.push(`${cardRef}: hodnota "lat" (${card.lat}) je mimo rozsah [-90, 90].`);
    }

    if (typeof card.lon !== 'number' || !Number.isFinite(card.lon)) {
      errors.push(`${cardRef}: neplatná hodnota "lon" (očekává se konečné číslo).`);
    } else if (card.lon < -180 || card.lon > 180) {
      errors.push(`${cardRef}: hodnota "lon" (${card.lon}) je mimo rozsah [-180, 180].`);
    }

    if (deckId === 'animals') {
      if (!VALID_HABITAT_TYPES.has(card.habitatType)) {
        errors.push(`${cardRef}: "habitatType" musí být "land", "marine" nebo "both" (má ${JSON.stringify(card.habitatType)}).`);
      }
      if (animalRanges && cardId) {
        validateAnimalRangeGeoJson(animalRanges[cardId], cardRef, errors);
      }
    }
  });

  return { deckId, shortName, fullName, mediaType, cards, categoryCounts, errors };
}

async function checkDirectPhotoUrl(url, attempt = 0) {
  const tryRequest = async (method) => {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
    return res;
  };

  let res;
  try {
    res = await tryRequest('HEAD');
    if (res.status === 405 || res.status === 403) {
      res.body?.cancel().catch(() => {});
      res = await tryRequest('GET');
    }
  } catch (err) {
    if (err && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
      return { ok: false, reason: `časový limit (${REQUEST_TIMEOUT_MS / 1000} s)`, url };
    }
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, reason: `síťová chyba (${detail})`, url };
  }

  if ((res.status === 429 || res.status === 503) && attempt < MAX_RETRIES) {
    res.body?.cancel().catch(() => {});
    const retryHeader = res.headers.get('retry-after');
    const waitMs = retryHeader
      ? parseRetryAfterMs(retryHeader)
      : Math.min(RETRY_DEFAULT_MS * (2 ** attempt), 15_000);
    await sleep(waitMs);
    return checkDirectPhotoUrl(url, attempt + 1);
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  res.body?.cancel().catch(() => {});

  if (res.status !== 200) {
    return { ok: false, reason: `photoUrl vrátilo HTTP ${res.status}`, url };
  }

  if (!contentType.startsWith('image/')) {
    return { ok: false, reason: `photoUrl není obrázek (content-type: ${contentType || 'neznámý'})`, url };
  }

  if (isBadWikiImage(url)) {
    return { ok: false, reason: 'photoUrl je blokováno filtrem isBadWikiImage (koláž/SVG/mapa)', url };
  }

  return { ok: true, sourceLang: 'photoUrl', thumbnailUrl: url };
}

async function fetchWikiSummary(lang, title, attempt = 0) {
  const normalizedTitle = title.trim().replace(/\s+/g, '_');
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(normalizedTitle)}`;

  let res;
  try {
    res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json'
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
  } catch (err) {
    if (err && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
      return { ok: false, reason: `časový limit (${REQUEST_TIMEOUT_MS / 1000} s)` };
    }
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, reason: `síťová chyba (${detail})` };
  }

  if ((res.status === 429 || res.status === 503) && attempt < MAX_RETRIES) {
    res.body?.cancel().catch(() => {});
    const retryHeader = res.headers.get('retry-after');
    const waitMs = retryHeader
      ? parseRetryAfterMs(retryHeader)
      : Math.min(RETRY_DEFAULT_MS * (2 ** attempt), 15_000);
    await sleep(waitMs);
    return fetchWikiSummary(lang, title, attempt + 1);
  }

  if (res.status === 404) {
    res.body?.cancel().catch(() => {});
    return { ok: false, reason: 'článek neexistuje (HTTP 404)' };
  }

  if (!res.ok) {
    res.body?.cancel().catch(() => {});
    return { ok: false, reason: `HTTP ${res.status}` };
  }

  let data;
  try {
    data = await res.json();
  } catch {
    return { ok: false, reason: 'neplatná JSON odpověď z API' };
  }

  const thumbnailSource = data?.thumbnail?.source;
  if (!isNonEmptyString(thumbnailSource)) {
    return { ok: false, reason: 'článek nemá thumbnail.source' };
  }

  const cleanThumb = thumbnailSource.trim();
  if (isBadWikiImage(cleanThumb, data?.pageimage || '')) {
    return { ok: false, reason: 'náhled zamítnut filtrem isBadWikiImage (koláž/SVG/mapa)', badUrl: cleanThumb };
  }

  return { ok: true, thumbnailUrl: cleanThumb };
}

function getPhotoSignature(card, deckId) {
  const photoUrl = isNonEmptyString(card.photoUrl) ? card.photoUrl.trim() : '';
  const wikiCsRaw = deckId === 'czechia'
    ? (card.photoWikiCs || card.wikiCs)
    : card.wikiCs;
  const wikiCs = isNonEmptyString(wikiCsRaw) ? wikiCsRaw.trim() : '';
  const wikiEn = isNonEmptyString(card.wikiEn) ? card.wikiEn.trim() : '';
  return `${photoUrl}|${wikiCs}|${wikiEn}`;
}

async function loadPhotoCache(cachePath) {
  try {
    const raw = await readFile(cachePath, 'utf8');
    const parsed = JSON.parse(raw);
    return isPlainObject(parsed) ? { data: parsed, existed: true } : { data: {}, existed: false };
  } catch {
    return { data: {}, existed: false };
  }
}

async function savePhotoCache(cachePath, cacheObj) {
  const sorted = {};
  for (const key of Object.keys(cacheObj).sort()) {
    sorted[key] = cacheObj[key];
  }
  await writeFile(cachePath, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
}

async function checkCardPhoto(card, deckId) {
  const photoUrl = isNonEmptyString(card.photoUrl) ? card.photoUrl.trim() : '';
  const wikiCsRaw = deckId === 'czechia'
    ? (card.photoWikiCs || card.wikiCs)
    : card.wikiCs;
  const wikiCs = isNonEmptyString(wikiCsRaw) ? wikiCsRaw.trim() : '';
  const wikiEn = isNonEmptyString(card.wikiEn) ? card.wikiEn.trim() : '';

  if (photoUrl) {
    const direct = await checkDirectPhotoUrl(photoUrl);
    if (direct.ok) {
      return { ok: true, sourceLang: 'photoUrl', thumbnailUrl: direct.thumbnailUrl, wikiCs, wikiEn, photoUrl };
    }
    return {
      ok: false,
      reason: `photoUrl: ${direct.reason}`,
      badUrls: [photoUrl],
      wikiCs,
      wikiEn,
      photoUrl
    };
  }

  if (!wikiCs && !wikiEn) {
    return { ok: false, reason: 'chybí photoUrl, wikiCs i wikiEn', badUrls: [], wikiCs, wikiEn, photoUrl };
  }

  const reasons = [];
  const badUrls = [];

  if (wikiCs) {
    const csResult = await fetchWikiSummary('cs', wikiCs);
    if (csResult.ok) {
      return { ok: true, sourceLang: 'cs', thumbnailUrl: csResult.thumbnailUrl, wikiCs, wikiEn, photoUrl };
    }
    reasons.push(`cs: ${csResult.reason}`);
    if (csResult.badUrl) badUrls.push(`cs=${csResult.badUrl}`);
  }

  if (wikiEn) {
    if (wikiCs) {
      await sleep(REQUEST_DELAY_MS);
    }
    const enResult = await fetchWikiSummary('en', wikiEn);
    if (enResult.ok) {
      return { ok: true, sourceLang: 'en', thumbnailUrl: enResult.thumbnailUrl, wikiCs, wikiEn, photoUrl };
    }
    reasons.push(`en: ${enResult.reason}`);
    if (enResult.badUrl) badUrls.push(`en=${enResult.badUrl}`);
  }

  return {
    ok: false,
    reason: reasons.join('; '),
    badUrls,
    wikiCs,
    wikiEn,
    photoUrl
  };
}

async function runWithConcurrency(items, limit, workerFn) {
  if (items.length === 0) return [];
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    let processed = 0;
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      if (processed > 0) {
        await sleep(REQUEST_DELAY_MS);
      }
      results[current] = await workerFn(items[current], current);
      processed += 1;
    }
  }

  const workerCount = Math.min(Math.max(1, limit), items.length);
  const workers = [];
  for (let i = 0; i < workerCount; i += 1) {
    workers.push(worker());
  }
  await Promise.all(workers);
  return results;
}

function getCardDisplayName(card, idx) {
  if (isPlainObject(card) && Array.isArray(card.rows) && isNonEmptyString(card.rows[0])) {
    return card.rows[0].trim();
  }
  if (isPlainObject(card) && isNonEmptyString(card.id)) {
    return card.id.trim();
  }
  return `Karta #${idx + 1}`;
}

async function loadBuiltinSource(builtinFile) {
  const code = await readFile(builtinFile, 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx, { filename: builtinFile });
  if (!ctx.DECK_META || !ctx.DECK_CARDS) {
    throw new Error(`Soubor "${builtinFile}" neobsahuje očekávané DECK_META / DECK_CARDS.`);
  }
  return ctx;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }
  if (options.error) {
    console.error(`Chyba: ${options.error}`);
    printHelp();
    process.exitCode = 1;
    return;
  }

  const modeLabel = options.photos ? 'struktura + fotky z Wikipedie (--photos)' : 'struktura';
  const filterLabel = options.deck ? ` | filtr: ${options.deck}` : '';
  console.log(`=== Kontrola balíčků (${modeLabel}${filterLabel}) ===`);
  console.log(`Složka JSON: ${options.decksDir}`);

  const includeBuiltin = !options.customDecksDir || options.customBuiltinFile;
  if (includeBuiltin) {
    console.log(`Vestavěné balíčky: ${options.builtinFile}`);
  }
  console.log('');

  const itemsToCheck = [];
  const availableIds = [];
  const seenDeckIds = new Map();
  const deckReports = [];
  const missingPhotos = [];
  let totalCards = 0;
  let totalStructureErrors = 0;
  let totalPhotosVerified = 0;
  let totalPhotosCached = 0;

  const canWriteCache = options.customCacheFile || (!options.customDecksDir && !options.customBuiltinFile);
  let photoCache = {};
  let cacheExisted = false;
  let cacheDirty = false;
  if (options.photos) {
    const loadedCache = await loadPhotoCache(options.cacheFile);
    photoCache = loadedCache.data;
    cacheExisted = loadedCache.existed;
  }

  let animalRanges = null;
  if (includeBuiltin) {
    try {
      const ctx = await loadBuiltinSource(options.builtinFile);
      const builtinIds = Object.keys(ctx.DECK_META);
      if (builtinIds.includes('animals')) {
        try {
          animalRanges = JSON.parse(await readFile(options.rangesFile, 'utf8'));
        } catch (err) {
          const detail = err instanceof Error ? err.message : String(err);
          console.error(`Chyba: Nelze načíst animal-ranges.json (${options.rangesFile}): ${detail}`);
          process.exitCode = 1;
          return;
        }
      }

      for (const id of builtinIds) {
        availableIds.push(id);
        if (options.deck && id.toLowerCase() !== options.deck) continue;
        const meta = ctx.DECK_META[id];
        const cards = Array.isArray(ctx.DECK_CARDS[id]) ? ctx.DECK_CARDS[id] : [];
        itemsToCheck.push({
          file: `builtin-decks.js#${id}`,
          isBuiltin: true,
          parsedDeck: {
            ...meta,
            cards
          },
          animalRanges: id === 'animals' ? animalRanges : null
        });
      }
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error(`Chyba: Nelze načíst vestavěné balíčky (${options.builtinFile}): ${detail}`);
      process.exitCode = 1;
      return;
    }
  }

  // Load JSON decks from index.json unless user explicitly requested a built-in-only custom file check
  const skipJsonDir = options.customBuiltinFile && !options.customDecksDir && options.deck && availableIds.includes(options.deck);
  if (!skipJsonDir) {
    const indexPath = path.join(options.decksDir, 'index.json');
    let rawIndex;
    try {
      rawIndex = await readFile(indexPath, 'utf8');
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error(`Chyba: Nelze přečíst soubor index.json (${indexPath}): ${detail}`);
      process.exitCode = 1;
      return;
    }

    let indexEntries;
    try {
      indexEntries = JSON.parse(rawIndex);
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error(`Chyba: index.json neobsahuje platný JSON: ${detail}`);
      process.exitCode = 1;
      return;
    }

    if (!Array.isArray(indexEntries)) {
      console.error('Chyba: index.json musí obsahovat JSON pole názvů souborů.');
      process.exitCode = 1;
      return;
    }

    for (const entry of indexEntries) {
      if (typeof entry !== 'string' || !FILENAME_RE.test(entry)) {
        if (!options.deck) {
          const errorMsg = `Neplatný název souboru v index.json: ${JSON.stringify(entry)}`;
          deckReports.push({
            file: String(entry),
            deckId: null,
            fullName: null,
            cardCount: 0,
            categoryCounts: new Map(),
            errors: [errorMsg],
            photosOk: 0,
            photosMissing: 0,
            photosSkipped: false
          });
          totalStructureErrors += 1;
        }
        continue;
      }

      const deckPath = path.join(options.decksDir, entry);
      let rawDeck;
      try {
        rawDeck = await readFile(deckPath, 'utf8');
      } catch (err) {
        if (!options.deck) {
          const detail = err instanceof Error ? err.message : String(err);
          deckReports.push({
            file: entry,
            deckId: null,
            fullName: null,
            cardCount: 0,
            categoryCounts: new Map(),
            errors: [`Nelze přečíst soubor: ${detail}`],
            photosOk: 0,
            photosMissing: 0,
            photosSkipped: false
          });
          totalStructureErrors += 1;
        }
        continue;
      }

      let parsedDeck;
      try {
        parsedDeck = JSON.parse(rawDeck);
      } catch (err) {
        if (!options.deck) {
          const detail = err instanceof Error ? err.message : String(err);
          deckReports.push({
            file: entry,
            deckId: null,
            fullName: null,
            cardCount: 0,
            categoryCounts: new Map(),
            errors: [`Neplatný JSON: ${detail}`],
            photosOk: 0,
            photosMissing: 0,
            photosSkipped: false
          });
          totalStructureErrors += 1;
        }
        continue;
      }

      const parsedId = isPlainObject(parsedDeck) && isNonEmptyString(parsedDeck.id)
        ? parsedDeck.id.trim()
        : path.basename(entry, '.json');
      availableIds.push(parsedId);

      if (options.deck && parsedId.toLowerCase() !== options.deck) continue;
      itemsToCheck.push({
        file: entry,
        isBuiltin: false,
        parsedDeck,
        animalRanges: null
      });
    }
  }

  if (options.deck && itemsToCheck.length === 0) {
    console.error(`Chyba: Balíček "${options.deck}" nebyl nalezen. Dostupná ID: ${availableIds.join(', ')}`);
    process.exitCode = 1;
    return;
  }

  if (itemsToCheck.length === 0 && deckReports.length === 0) {
    console.log('Nebyly nalezeny žádné balíčky ke kontrole.');
    console.log('\n=== Souhrn ===');
    console.log('Balíčků celkem: 0');
    console.log('Karet celkem: 0');
    console.log('Chyb struktury: 0');
    if (options.photos) console.log('Karet bez fotky: 0');
    return;
  }

  for (const item of itemsToCheck) {
    const validation = validateDeck(item.parsedDeck, seenDeckIds, {
      isBuiltin: item.isBuiltin,
      animalRanges: item.animalRanges
    });
    if (validation.deckId && !seenDeckIds.has(validation.deckId)) {
      seenDeckIds.set(validation.deckId, item.file);
    }

    const skipPhotos = validation.mediaType === 'flag';
    const report = {
      file: item.file,
      deckId: validation.deckId,
      fullName: validation.fullName,
      cardCount: validation.cards.length,
      categoryCounts: validation.categoryCounts,
      errors: validation.errors,
      photosOk: 0,
      photosMissing: 0,
      photosVerified: 0,
      photosCached: 0,
      photosSkipped: skipPhotos
    };

    totalCards += report.cardCount;
    totalStructureErrors += report.errors.length;

    if (options.photos && validation.cards.length > 0 && !skipPhotos) {
      const checkItems = validation.cards
        .map((card, idx) => ({ card, idx }))
        .filter(({ card }) => isPlainObject(card));

      const toFetch = [];
      for (const entry of checkItems) {
        const cardId = isNonEmptyString(entry.card.id) ? entry.card.id.trim() : null;
        const cacheKey = cardId && validation.deckId ? `${validation.deckId}:${cardId}` : null;
        const signature = getPhotoSignature(entry.card, validation.deckId);

        if (!options.noCache && cacheKey && photoCache[cacheKey] === signature) {
          report.photosOk += 1;
          report.photosCached += 1;
          totalPhotosCached += 1;
        } else {
          toFetch.push({ ...entry, cacheKey, signature });
        }
      }

      if (toFetch.length === 0) {
        console.log(`Fotky pro ${item.file}: všech ${report.photosCached} karet ověřeno z cache.`);
      } else {
        console.log(`Kontroluji fotky pro ${item.file} (${toFetch.length} nově přes API, ${report.photosCached} z cache)...`);
        let doneCount = 0;
        const results = await runWithConcurrency(toFetch, CONCURRENCY, async (entry) => {
          const result = await checkCardPhoto(entry.card, validation.deckId);
          doneCount += 1;
          if (doneCount % 18 === 0 || doneCount === toFetch.length) {
            console.log(`  [${item.file}] ${doneCount}/${toFetch.length}`);
          }
          return { ...entry, result };
        });

        for (const resItem of results) {
          report.photosVerified += 1;
          totalPhotosVerified += 1;
          if (resItem.result.ok) {
            report.photosOk += 1;
            if (resItem.cacheKey) {
              if (photoCache[resItem.cacheKey] !== resItem.signature) {
                photoCache[resItem.cacheKey] = resItem.signature;
                cacheDirty = true;
              }
            }
          } else {
            report.photosMissing += 1;
            if (resItem.cacheKey && Object.prototype.hasOwnProperty.call(photoCache, resItem.cacheKey)) {
              delete photoCache[resItem.cacheKey];
              cacheDirty = true;
            }
            missingPhotos.push({
              deckId: validation.deckId || item.file,
              cardId: isNonEmptyString(resItem.card.id) ? resItem.card.id.trim() : `#${resItem.idx + 1}`,
              cardName: getCardDisplayName(resItem.card, resItem.idx),
              reason: resItem.result.reason,
              badUrls: resItem.result.badUrls || [],
              wikiCs: resItem.result.wikiCs,
              wikiEn: resItem.result.wikiEn,
              photoUrl: resItem.result.photoUrl
            });
          }
        }
      }
    }

    deckReports.push(report);
  }

  if (options.photos && canWriteCache && (cacheDirty || (!cacheExisted && Object.keys(photoCache).length > 0))) {
    try {
      await savePhotoCache(options.cacheFile, photoCache);
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error(`Varování: Nelze uložit cache fotek (${options.cacheFile}): ${detail}`);
    }
  }

  console.log('--- Výsledky po balíčcích ---');
  for (const report of deckReports) {
    const title = report.fullName
      ? `${report.fullName} (${report.deckId || '?'})`
      : report.deckId || '(neznámý balíček)';
    const status = report.errors.length === 0
      ? 'OK'
      : `CHYBA (${report.errors.length})`;
    let photoSummary = '';
    if (options.photos) {
      photoSummary = report.photosSkipped
        ? ' | fotky: přeskočeno (SVG vlajky)'
        : ` | fotky: ${report.photosOk} OK (${report.photosVerified} nově, ${report.photosCached} z cache), ${report.photosMissing} chybí`;
    }

    console.log(`• ${report.file} – ${title} | karet: ${report.cardCount} | struktura: ${status}${photoSummary}`);
    if (report.categoryCounts.size > 0) {
      const cats = [...report.categoryCounts.entries()]
        .map(([name, count]) => `${name}: ${count}`)
        .join(', ');
      console.log(`    Kategorie: ${cats}`);
    }
    for (const error of report.errors) {
      console.log(`    - ${error}`);
    }
  }

  if (options.photos) {
    console.log('\n--- Karty bez fotky na Wikipedii ---');
    if (missingPhotos.length === 0) {
      console.log('Všechny kontrolované karty mají platnou fotku.');
    } else {
      for (const item of missingPhotos) {
        const csLabel = item.wikiCs || '—';
        const enLabel = item.wikiEn || '—';
        const extraPhoto = item.photoUrl ? `, photoUrl: ${item.photoUrl}` : '';
        const badUrlNote = item.badUrls.length > 0 ? ` | zamítnuté URL: ${item.badUrls.join(', ')}` : '';
        console.log(
          `- [${item.deckId}] ${item.cardId} (${item.cardName}) – ${item.reason} [wikiCs: ${csLabel}, wikiEn: ${enLabel}${extraPhoto}]${badUrlNote}`
        );
      }
    }
  }

  console.log('\n=== Souhrn ===');
  console.log(`Balíčků celkem: ${deckReports.length}`);
  console.log(`Karet celkem: ${totalCards}`);
  console.log(`Chyb struktury: ${totalStructureErrors}`);
  if (options.photos) {
    console.log(`Ověřeno fotek nově: ${totalPhotosVerified} | přeskočeno z cache: ${totalPhotosCached}`);
    console.log(`Karet bez fotky: ${missingPhotos.length}`);
  }

  if (totalStructureErrors > 0 || (options.photos && missingPhotos.length > 0)) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`Neočekávaná chyba: ${detail}`);
  process.exitCode = 1;
});
