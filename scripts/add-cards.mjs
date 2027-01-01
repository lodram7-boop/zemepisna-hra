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

const BUILTIN_DECK_CONFIG = {
  flags: { rawVar: 'RAW_COUNTRIES' },
  czechia: { rawVar: 'RAW_CZECHIA' },
  landmarks: { rawVar: 'RAW_LANDMARKS' },
  animals: { rawVar: 'RAW_ANIMALS' }
};

const DECK_ALIASES = {
  monuments: 'landmarks'
};

const VALID_HABITAT_TYPES = new Set(['land', 'marine', 'both']);
const ANIMAL_ART_TYPES = [
  'mammal_cat',
  'mammal_large',
  'mammal_bear',
  'mammal_other',
  'mammal_marine',
  'mammal_primate',
  'mammal_canid',
  'bird',
  'reptile',
  'fish',
  'amphibian',
  'invertebrate'
];
const COUNTRY_NUM_RE = /^\d{3}$/;
const FILENAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/;

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function printHelp() {
  console.log(`Použití:
  node scripts/add-cards.mjs --list <cil> [přepínače]
  node scripts/add-cards.mjs --merge <cil> <davka-soubor> [přepínače]
  node scripts/add-cards.mjs --help

Cíl (<cil>):
  - cesta k JSON souboru (např. decks/world-cities.json)
  - nebo ID balíčku:
      JSON balíčky: world-cities, personalities, world-cuisine (nebo jiný v decks/index.json)
      Vestavěné:    flags, czechia, landmarks (alias: monuments), animals

Volitelné přepínače:
  --builtin-file <cesta>  Cesta k builtin-decks.js (výchozí: data/builtin-decks.js)
  --ranges-file <cesta>   Cesta k animal-ranges.json (výchozí: data/animal-ranges.json)
  --decks-dir <cesta>     Cesta ke složce decks/ (výchozí: decks/)
  --help, -h              Zobrazí tuto nápovědu

Příklady:
  node scripts/add-cards.mjs --list world-cities
  node scripts/add-cards.mjs --list animals
  node scripts/add-cards.mjs --merge world-cities decks/_batch.json
  node scripts/add-cards.mjs --merge animals decks/_batch.json`);
}

function parseCliArgs(argv) {
  const positionals = [];
  const options = {
    builtinFile: DEFAULT_BUILTIN_FILE,
    rangesFile: DEFAULT_RANGES_FILE,
    decksDir: DEFAULT_DECKS_DIR,
    help: false
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--builtin-file') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) throw new Error('Chybí hodnota pro --builtin-file.');
      options.builtinFile = path.resolve(next);
      i += 1;
    } else if (arg.startsWith('--builtin-file=')) {
      options.builtinFile = path.resolve(arg.slice('--builtin-file='.length));
    } else if (arg === '--ranges-file') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) throw new Error('Chybí hodnota pro --ranges-file.');
      options.rangesFile = path.resolve(next);
      i += 1;
    } else if (arg.startsWith('--ranges-file=')) {
      options.rangesFile = path.resolve(arg.slice('--ranges-file='.length));
    } else if (arg === '--decks-dir') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) throw new Error('Chybí hodnota pro --decks-dir.');
      options.decksDir = path.resolve(next);
      i += 1;
    } else if (arg.startsWith('--decks-dir=')) {
      options.decksDir = path.resolve(arg.slice('--decks-dir='.length));
    } else {
      positionals.push(arg);
    }
  }

  return { positionals, options };
}

async function readJsonFile(filePath, label) {
  let raw;
  try {
    raw = await readFile(filePath, 'utf8');
  } catch (err) {
    throw new Error(`Nelze přečíst ${label} "${filePath}": ${err.message}`);
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Neplatný JSON v ${label} "${filePath}": ${err.message}`);
  }
}

async function loadBuiltinDecks(filePath) {
  let code;
  try {
    code = await readFile(filePath, 'utf8');
  } catch (err) {
    throw new Error(`Nelze přečíst vestavěné balíčky "${filePath}": ${err.message}`);
  }
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx, { filename: filePath });
  if (!ctx.DECK_META || !ctx.DECK_CARDS) {
    throw new Error(`Soubor "${filePath}" neobsahuje očekávané DECK_META / DECK_CARDS.`);
  }
  return { code, ctx };
}

function normalizeTargetId(raw) {
  const low = raw.trim().toLowerCase();
  return DECK_ALIASES[low] || low;
}

function looksLikePath(targetArg) {
  return (
    targetArg.endsWith('.json') ||
    targetArg.endsWith('.js') ||
    targetArg.includes('/') ||
    targetArg.includes('\\')
  );
}

async function resolveTarget(targetArg, options) {
  const trimmed = targetArg.trim();
  if (looksLikePath(trimmed)) {
    const absPath = path.resolve(trimmed);
    if (absPath.toLowerCase().endsWith('.js')) {
      throw new Error(`Pro vestavěné balíčky v "${trimmed}" zadejte přímo ID: flags, czechia, landmarks (alias monuments) nebo animals.`);
    }
    return { kind: 'json', filePath: absPath };
  }

  const normalizedId = normalizeTargetId(trimmed);
  if (BUILTIN_DECK_CONFIG[normalizedId]) {
    return { kind: 'builtin', deckId: normalizedId, filePath: options.builtinFile };
  }

  const indexPath = path.join(options.decksDir, 'index.json');
  try {
    const entries = JSON.parse(await readFile(indexPath, 'utf8'));
    if (Array.isArray(entries)) {
      for (const entry of entries) {
        if (typeof entry !== 'string' || !FILENAME_RE.test(entry)) continue;
        const candidatePath = path.join(options.decksDir, entry);
        try {
          const parsed = JSON.parse(await readFile(candidatePath, 'utf8'));
          if (isPlainObject(parsed) && isNonEmptyString(parsed.id) && parsed.id.trim().toLowerCase() === normalizedId) {
            return { kind: 'json', deckId: parsed.id.trim(), filePath: candidatePath };
          }
          if (entry.toLowerCase() === `${normalizedId}.json`) {
            return { kind: 'json', deckId: normalizedId, filePath: candidatePath };
          }
        } catch {
          // Ignore malformed sibling files while searching by id.
        }
      }
    }
  } catch {
    // Fall through to error reporting below.
  }

  throw new Error(
    `Neznámý balíček "${targetArg}". Dostupná vestavěná ID: flags, czechia, landmarks (monuments), animals. Pro JSON balíčky zadejte cestu (např. decks/world-cities.json) nebo jejich ID.`
  );
}

function formatCategories(cards) {
  const counts = new Map();
  for (const card of cards) {
    const cat = isPlainObject(card) && isNonEmptyString(card.category)
      ? card.category.trim()
      : '(bez kategorie)';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => `${name}: ${count}`)
    .join(', ');
}

function formatCompactFields(fields) {
  const lines = fields.map((field) => `  ${JSON.stringify(field)}`);
  return `[\n${lines.join(',\n')}\n]`;
}

function buildBuiltinSampleCard(deckId, ctx) {
  const rawVar = BUILTIN_DECK_CONFIG[deckId].rawVar;
  const rows = ctx[rawVar];
  if (!Array.isArray(rows) || rows.length === 0) return null;
  const r = rows[0];

  if (deckId === 'flags') {
    return {
      id: r[0],
      category: r[4],
      rows: [r[2], r[3], r[4], String(r[5]), r[6], r[7]],
      lat: Number(r[8]),
      lon: Number(r[9]),
      countryNum: r[1]
    };
  }
  if (deckId === 'czechia') {
    const sample = {
      id: r[0],
      category: r[2],
      rows: [r[1], r[2], r[3], r[4], r[5], r[6]],
      lat: Number(r[7]),
      lon: Number(r[8]),
      wikiCs: r[9],
      artType: r[10]
    };
    if (r[11]) sample.photoWikiCs = r[11];
    return sample;
  }
  if (deckId === 'landmarks') {
    return {
      id: r[0],
      category: r[4],
      rows: [r[1], r[2], r[3], r[4], r[5], r[6]],
      lat: Number(r[7]),
      lon: Number(r[8]),
      countryNum: r[9],
      wikiEn: r[10],
      wikiCs: r[11],
      artType: r[12]
    };
  }
  if (deckId === 'animals') {
    const habitatType = (ctx.ANIMAL_HABITAT_TYPES && ctx.ANIMAL_HABITAT_TYPES[r[0]]) || 'land';
    return {
      id: r[0],
      category: r[2],
      rows: [r[1], r[2], r[3], r[4], r[5], r[6]],
      lat: Number(r[7]),
      lon: Number(r[8]),
      mapScale: Number(r[9]),
      rangePts: r[10],
      habitatType,
      wikiEn: r[11],
      wikiCs: r[12],
      artType: r[13]
    };
  }
  return null;
}

async function runList(targetArg, options) {
  const target = await resolveTarget(targetArg, options);

  if (target.kind === 'json') {
    const deck = await readJsonFile(target.filePath, 'soubor balíčku');
    if (!isPlainObject(deck)) {
      throw new Error(`Soubor "${target.filePath}" musí obsahovat kořenový JSON objekt.`);
    }
    if (!Array.isArray(deck.cards)) {
      throw new Error(`Soubor "${target.filePath}" neobsahuje pole "cards".`);
    }
    if (!Array.isArray(deck.fields)) {
      throw new Error(`Soubor "${target.filePath}" neobsahuje pole "fields".`);
    }

    const fullName = isNonEmptyString(deck.fullName) ? deck.fullName.trim() : path.basename(target.filePath);
    const deckId = isNonEmptyString(deck.id) ? deck.id.trim() : '?';
    const cards = deck.cards;
    const categoriesText = cards.length > 0 ? formatCategories(cards) : 'žádné';
    const names = cards.map((card) => {
      if (isPlainObject(card) && Array.isArray(card.rows) && isNonEmptyString(card.rows[0])) {
        return card.rows[0].trim();
      }
      if (isPlainObject(card) && isNonEmptyString(card.id)) {
        return `[${card.id.trim()}]`;
      }
      return '[?]';
    });

    console.log(`Balíček: ${fullName} (id: ${deckId}) | Karet: ${cards.length} | Kategorie: ${categoriesText}`);
    console.log(`Existující názvy (${cards.length}): ${names.join(', ')}`);
    console.log(`Definice fields:\n${formatCompactFields(deck.fields)}`);
    if (cards.length > 0) {
      console.log(`Ukázková karta:\n${JSON.stringify(cards[0], null, 2)}`);
    } else {
      console.log('Ukázková karta: (balíček je prázdný)');
    }
    return;
  }

  const { ctx } = await loadBuiltinDecks(target.filePath);
  const deckId = target.deckId;
  const meta = ctx.DECK_META[deckId];
  const cards = ctx.DECK_CARDS[deckId];
  if (!meta || !Array.isArray(cards)) {
    throw new Error(`Vestavěný balíček "${deckId}" nebyl v "${target.filePath}" nalezen.`);
  }

  const categoriesText = cards.length > 0 ? formatCategories(cards) : 'žádné';
  const names = cards.map((card) => (Array.isArray(card.rows) && isNonEmptyString(card.rows[0]) ? card.rows[0].trim() : card.id));
  const sample = buildBuiltinSampleCard(deckId, ctx);

  console.log(`Balíček: ${meta.fullName} (id: ${deckId}, vestavěný) | Karet: ${cards.length} | Kategorie: ${categoriesText}`);
  console.log(`Existující názvy (${cards.length}): ${names.join(', ')}`);
  console.log(`Definice fields:\n${formatCompactFields(meta.fields)}`);
  if (sample) {
    console.log(`Ukázková karta (formát pro decks/_batch.json):\n${JSON.stringify(sample, null, 2)}`);
  }

  if (deckId === 'animals') {
    console.log('Poznámka pro Zvířata:');
    console.log('  - Povinné pole: "habitatType": "land" | "marine" | "both".');
    console.log('  - Volitelné pole: "rangeGeoJson" (GeoJSON Polygon / MultiPolygon bez skoku přes antimeridián ±180°).');
    console.log('    Při --merge bude rangeGeoJson vyjmut z karty, souřadnice zaokrouhleny na 2 des. místa a uloženy pod card.id do data/animal-ranges.json.');
    console.log(`  - Používané hodnoty "artType": ${ANIMAL_ART_TYPES.join(', ')}`);
  } else if (deckId === 'czechia') {
    console.log('Poznámka pro Česko: volitelné pole "photoWikiCs" umožní určit jiný článek CS Wikipedie pro fotku než "wikiCs".');
  } else if (deckId === 'flags') {
    console.log('Poznámka pro Vlajky: rows[3] je počet sousedů (číslo/řetězec), "countryNum" je 3místný ISO-3166-1 numeric string.');
  }
}

function roundCoord(value) {
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function validateAndRoundRing(ring, label) {
  if (!Array.isArray(ring) || ring.length < 4) {
    throw new Error(`${label}: kruh polygonu musí mít alespoň 4 souřadnice.`);
  }
  const roundedRing = [];
  for (let i = 0; i < ring.length; i += 1) {
    const pt = ring[i];
    if (!Array.isArray(pt) || pt.length < 2) {
      throw new Error(`${label}: bod #${i} musí být [lon, lat].`);
    }
    const lon = Number(pt[0]);
    const lat = Number(pt[1]);
    if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
      throw new Error(`${label}: neplatná délka lon (${pt[0]}) v bodě #${i}.`);
    }
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      throw new Error(`${label}: neplatná šířka lat (${pt[1]}) v bodě #${i}.`);
    }
    if (i > 0) {
      const prevLon = roundedRing[i - 1][0];
      if (Math.abs(lon - prevLon) > 180) {
        throw new Error(`${label}: zjištěn skok přes antimeridián (±180°) mezi lon ${prevLon} a ${lon}. Rozdělte polygon na západní a východní část.`);
      }
    }
    roundedRing.push([roundCoord(lon), roundCoord(lat)]);
  }
  const first = roundedRing[0];
  const last = roundedRing[roundedRing.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    roundedRing.push([first[0], first[1]]);
  }
  return roundedRing;
}

function sanitizeRangeGeoJson(geo, cardId) {
  const label = `rangeGeoJson pro "${cardId}"`;
  if (!isPlainObject(geo)) {
    throw new Error(`${label}: musí být GeoJSON objekt.`);
  }
  if (geo.type === 'Polygon') {
    if (!Array.isArray(geo.coordinates) || geo.coordinates.length === 0) {
      throw new Error(`${label}: Polygon musí mít neprázdné pole "coordinates".`);
    }
    return {
      type: 'Polygon',
      coordinates: geo.coordinates.map((ring, idx) => validateAndRoundRing(ring, `${label} (ring #${idx})`))
    };
  }
  if (geo.type === 'MultiPolygon') {
    if (!Array.isArray(geo.coordinates) || geo.coordinates.length === 0) {
      throw new Error(`${label}: MultiPolygon musí mít neprázdné pole "coordinates".`);
    }
    return {
      type: 'MultiPolygon',
      coordinates: geo.coordinates.map((poly, pIdx) => {
        if (!Array.isArray(poly) || poly.length === 0) {
          throw new Error(`${label}: polygon #${pIdx} v MultiPolygon musí být neprázdné pole kruhů.`);
        }
        return poly.map((ring, rIdx) => validateAndRoundRing(ring, `${label} (poly #${pIdx}, ring #${rIdx})`));
      })
    };
  }
  throw new Error(`${label}: podporován je pouze typ "Polygon" nebo "MultiPolygon" (dostal jsem ${JSON.stringify(geo.type)}).`);
}

function jsString(value) {
  const s = String(value ?? '');
  return `'${s
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')}'`;
}

function formatNumberOrLiteral(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) {
    throw new Error(`Očekáváno konečné číslo, dostal jsem: ${JSON.stringify(n)}.`);
  }
  return String(n);
}

function cardToBuiltinTupleLine(deckId, card) {
  const rows = card.rows.map((v) => String(v).trim());
  const id = card.id.trim();
  const lat = Number(card.lat);
  const lon = Number(card.lon);

  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    throw new Error(`Karta "${id}": neplatná zeměpisná šířka "lat" (${card.lat}).`);
  }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    throw new Error(`Karta "${id}": neplatná zeměpisná délka "lon" (${card.lon}).`);
  }

  if (deckId === 'flags') {
    const num = String(card.countryNum ?? card.num ?? '').trim();
    if (!COUNTRY_NUM_RE.test(num)) {
      throw new Error(`Karta "${id}": chybí platný 3místný "countryNum".`);
    }
    const neighbors = Number(rows[3]);
    if (!Number.isFinite(neighbors) || neighbors < 0) {
      throw new Error(`Karta "${id}": rows[3] (počet sousedů) musí být nezáporné číslo.`);
    }
    return `      [${jsString(id)},${jsString(num)},${jsString(rows[0])},${jsString(rows[1])},${jsString(rows[2])},${Math.round(neighbors)},${jsString(rows[4])},${jsString(rows[5])},${formatNumberOrLiteral(lat)},${formatNumberOrLiteral(lon)}]`;
  }

  if (deckId === 'czechia') {
    const wikiCs = String(card.wikiCs ?? '').trim();
    const artType = String(card.artType ?? 'city').trim();
    const photoWikiCs = String(card.photoWikiCs ?? '').trim();
    const parts = [
      jsString(id),
      jsString(rows[0]),
      jsString(rows[1]),
      jsString(rows[2]),
      jsString(rows[3]),
      jsString(rows[4]),
      jsString(rows[5]),
      formatNumberOrLiteral(lat),
      formatNumberOrLiteral(lon),
      jsString(wikiCs),
      jsString(artType)
    ];
    if (photoWikiCs && photoWikiCs !== wikiCs) {
      parts.push(jsString(photoWikiCs));
    }
    return `      [${parts.join(',')}]`;
  }

  if (deckId === 'landmarks') {
    const num = String(card.countryNum ?? card.num ?? '').trim();
    if (!COUNTRY_NUM_RE.test(num)) {
      throw new Error(`Karta "${id}": chybí platný 3místný "countryNum".`);
    }
    const wikiEn = String(card.wikiEn ?? '').trim();
    const wikiCs = String(card.wikiCs ?? '').trim();
    const artType = String(card.artType ?? 'monument').trim();
    return `      [${jsString(id)},${jsString(rows[0])},${jsString(rows[1])},${jsString(rows[2])},${jsString(rows[3])},${jsString(rows[4])},${jsString(rows[5])},${formatNumberOrLiteral(lat)},${formatNumberOrLiteral(lon)},${jsString(num)},${jsString(wikiEn)},${jsString(wikiCs)},${jsString(artType)}]`;
  }

  if (deckId === 'animals') {
    const mapScale = card.mapScale !== undefined ? Number(card.mapScale) : 165;
    if (!Number.isFinite(mapScale) || mapScale <= 0) {
      throw new Error(`Karta "${id}": neplatné "mapScale" (${card.mapScale}).`);
    }
    const rangePts = Array.isArray(card.rangePts) && card.rangePts.length > 0
      ? card.rangePts
      : [[roundCoord(lon), roundCoord(lat), 16]];
    const wikiEn = String(card.wikiEn ?? '').trim();
    const wikiCs = String(card.wikiCs ?? '').trim();
    const artType = String(card.artType ?? 'mammal_other').trim();
    return `      [${jsString(id)},${jsString(rows[0])},${jsString(rows[1])},${jsString(rows[2])},${jsString(rows[3])},${jsString(rows[4])},${jsString(rows[5])},${formatNumberOrLiteral(lat)},${formatNumberOrLiteral(lon)},${formatNumberOrLiteral(mapScale)},${JSON.stringify(rangePts)},${jsString(wikiEn)},${jsString(wikiCs)},${jsString(artType)}]`;
  }

  throw new Error(`Nepodporovaný vestavěný balíček "${deckId}".`);
}

function skipStringAndComments(code, i) {
  const ch = code[i];
  const next = code[i + 1];
  if (ch === '/' && next === '/') {
    let j = i + 2;
    while (j < code.length && code[j] !== '\n') j += 1;
    return j;
  }
  if (ch === '/' && next === '*') {
    const closeIdx = code.indexOf('*/', i + 2);
    return closeIdx === -1 ? code.length : closeIdx + 2;
  }
  if (ch === "'" || ch === '"' || ch === '`') {
    let j = i + 1;
    while (j < code.length) {
      if (code[j] === '\\') {
        j += 2;
        continue;
      }
      if (code[j] === ch) return j + 1;
      j += 1;
    }
    return code.length;
  }
  return i;
}

function findMatchingCloser(code, openIdx, openChar, closeChar) {
  let depth = 0;
  let i = openIdx;
  while (i < code.length) {
    const skipped = skipStringAndComments(code, i);
    if (skipped !== i) {
      i = skipped;
      continue;
    }
    if (code[i] === openChar) depth += 1;
    else if (code[i] === closeChar) {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  return -1;
}

function findVarBlockRange(code, varName, openChar, closeChar) {
  const declRe = new RegExp(`\\bvar\\s+${varName}\\s*=\\s*\\${openChar}`);
  const match = declRe.exec(code);
  if (!match) {
    throw new Error(`Nelze najít deklaraci "var ${varName} = ${openChar}" v builtin-decks.js.`);
  }
  const openIdx = match.index + match[0].length - 1;
  const closeIdx = findMatchingCloser(code, openIdx, openChar, closeChar);
  if (closeIdx === -1) {
    throw new Error(`Nelze najít uzavírací znak "${closeChar}" pro "var ${varName}".`);
  }
  return { openIdx, closeIdx };
}

function findLastSignificantIndex(code, startExclusive, endExclusive) {
  let lastIdx = -1;
  let i = startExclusive + 1;
  while (i < endExclusive) {
    const ch = code[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      i += 1;
      continue;
    }
    if ((ch === '/' && code[i + 1] === '/') || (ch === '/' && code[i + 1] === '*')) {
      i = skipStringAndComments(code, i);
      continue;
    }
    const skipped = skipStringAndComments(code, i);
    if (skipped !== i) {
      lastIdx = skipped - 1;
      i = skipped;
      continue;
    }
    lastIdx = i;
    i += 1;
  }
  return lastIdx;
}

function appendItemsToBlock(code, varName, openChar, closeChar, newLines, eol) {
  if (newLines.length === 0) return code;
  const { openIdx, closeIdx } = findVarBlockRange(code, varName, openChar, closeChar);
  const lastSigIdx = findLastSignificantIndex(code, openIdx, closeIdx);
  const hasExisting = lastSigIdx !== -1;
  const needsComma = hasExisting && code[lastSigIdx] !== ',';

  let lineStart = closeIdx;
  while (lineStart > 0 && code[lineStart - 1] !== '\n' && code[lineStart - 1] !== '\r') {
    lineStart -= 1;
  }
  const closingIndent = code.slice(lineStart, closeIdx);

  let prefix = code.slice(0, hasExisting ? lastSigIdx + 1 : openIdx + 1);
  if (needsComma) prefix += ',';
  const suffix = code.slice(closeIdx);
  const inserted = `${eol}${newLines.join(`,${eol}`)}${eol}${closingIndent}`;
  return `${prefix}${inserted}${suffix}`;
}

function updateDeckMetaCounts(code, deckId, oldCount, newCount) {
  if (oldCount === newCount) return code;
  const metaRange = findVarBlockRange(code, 'DECK_META', '{', '}');
  const metaBody = code.slice(metaRange.openIdx, metaRange.closeIdx + 1);
  const deckKeyRe = new RegExp(`(?:^|[,{\\s])${deckId}\\s*:\\s*\\{`, 'm');
  const deckMatch = deckKeyRe.exec(metaBody);
  if (!deckMatch) return code;

  const localOpen = deckMatch.index + deckMatch[0].length - 1;
  const localClose = findMatchingCloser(metaBody, localOpen, '{', '}');
  if (localClose === -1) return code;

  const absOpen = metaRange.openIdx + localOpen;
  const absClose = metaRange.openIdx + localClose;
  let block = code.slice(absOpen, absClose + 1);

  const countRe = new RegExp(`\\b${oldCount}\\b`, 'g');
  block = block.replace(/((?:subtitle|allOptionLabel)\s*:\s*(['"`]))([\s\S]*?)(\2)/g, (full, head, quote, value, tail) => {
    const updated = value.replace(countRe, String(newCount));
    return `${head}${updated}${tail}`;
  });

  return `${code.slice(0, absOpen)}${block}${code.slice(absClose + 1)}`;
}

function extractIncomingCards(batchData, batchPath) {
  if (Array.isArray(batchData)) return batchData;
  if (isPlainObject(batchData) && Array.isArray(batchData.cards)) return batchData.cards;
  throw new Error(
    `Dávkový soubor "${batchPath}" musí obsahovat pole karet ([...]) nebo objekt s polem "cards".`
  );
}

async function runMerge(targetArg, batchArg, options) {
  const target = await resolveTarget(targetArg, options);
  const batchPath = path.resolve(batchArg);

  const batchData = await readJsonFile(batchPath, 'dávkový soubor');
  const incoming = extractIncomingCards(batchData, batchPath);

  const validationErrors = [];
  incoming.forEach((card, idx) => {
    const label = `Položka #${idx + 1}`;
    if (!isPlainObject(card)) {
      validationErrors.push(`${label}: musí být objekt.`);
      return;
    }
    if (!isNonEmptyString(card.id)) {
      validationErrors.push(`${label}: chybí nebo je prázdné pole "id".`);
    }
    if (!Array.isArray(card.rows) || !isNonEmptyString(card.rows[0])) {
      validationErrors.push(`${label}: chybí pole "rows" nebo je prázdné "rows[0]".`);
    }
  });

  if (validationErrors.length > 0) {
    throw new Error(
      `Dávka "${batchPath}" obsahuje neplatné položky (cílový soubor nebyl změněn):\n- ${validationErrors.join('\n- ')}`
    );
  }

  if (target.kind === 'json') {
    const deck = await readJsonFile(target.filePath, 'cílový balíček');
    if (!isPlainObject(deck) || !Array.isArray(deck.cards)) {
      throw new Error(`Cílový soubor "${target.filePath}" musí obsahovat objekt s polem "cards".`);
    }

    const existingIds = new Set();
    const existingNames = new Set();
    for (const card of deck.cards) {
      if (!isPlainObject(card)) continue;
      if (isNonEmptyString(card.id)) existingIds.add(card.id.trim().toLowerCase());
      if (Array.isArray(card.rows) && isNonEmptyString(card.rows[0])) {
        existingNames.add(card.rows[0].trim().toLowerCase());
      }
    }

    const added = [];
    const skipped = [];
    for (const card of incoming) {
      const idRaw = card.id.trim();
      const nameRaw = card.rows[0].trim();
      const idKey = idRaw.toLowerCase();
      const nameKey = nameRaw.toLowerCase();
      const dupId = existingIds.has(idKey);
      const dupName = existingNames.has(nameKey);
      if (dupId || dupName) {
        const reasons = [];
        if (dupId) reasons.push(`id "${idRaw}"`);
        if (dupName) reasons.push(`název "${nameRaw}"`);
        skipped.push(`${nameRaw} (${reasons.join(', ')})`);
        continue;
      }
      added.push(card);
      existingIds.add(idKey);
      existingNames.add(nameKey);
    }

    if (added.length > 0) {
      deck.cards.push(...added);
      await writeFile(target.filePath, `${JSON.stringify(deck, null, 2)}\n`, 'utf8');
    }

    const deckIdLabel = isNonEmptyString(deck.id) ? deck.id.trim() : path.basename(target.filePath, '.json');
    console.log(`Přidáno karet: ${added.length}`);
    console.log(`Přeskočeno duplicit: ${skipped.length}`);
    for (const item of skipped) console.log(`  - ${item}`);
    console.log(`Nový celkový počet karet: ${deck.cards.length}`);
    if (added.length > 0) {
      console.log(`Doporučení: ověřte změny pomocí \`node scripts/check-decks.mjs --photos --deck ${deckIdLabel}\`.`);
    }
    return;
  }

  // Built-in deck merge (data/builtin-decks.js + optional data/animal-ranges.json)
  const deckId = target.deckId;
  const { code, ctx } = await loadBuiltinDecks(target.filePath);
  const existingCards = ctx.DECK_CARDS[deckId];
  const oldCount = existingCards.length;
  const rawVar = BUILTIN_DECK_CONFIG[deckId].rawVar;
  const eol = code.includes('\r\n') ? '\r\n' : '\n';

  const existingIds = new Set();
  const existingNames = new Set();
  for (const card of existingCards) {
    if (isNonEmptyString(card.id)) existingIds.add(card.id.trim().toLowerCase());
    if (Array.isArray(card.rows) && isNonEmptyString(card.rows[0])) {
      existingNames.add(card.rows[0].trim().toLowerCase());
    }
  }

  const addedTupleLines = [];
  const addedHabitatLines = [];
  const newRanges = new Map();
  const skipped = [];
  let addedCount = 0;

  for (const rawCard of incoming) {
    const idRaw = rawCard.id.trim();
    const nameRaw = rawCard.rows[0].trim();
    const idKey = idRaw.toLowerCase();
    const nameKey = nameRaw.toLowerCase();
    const dupId = existingIds.has(idKey);
    const dupName = existingNames.has(nameKey);

    if (dupId || dupName) {
      const reasons = [];
      if (dupId) reasons.push(`id "${idRaw}"`);
      if (dupName) reasons.push(`název "${nameRaw}"`);
      skipped.push(`${nameRaw} (${reasons.join(', ')})`);
      continue;
    }

    if (rawCard.rows.length !== 6 || !rawCard.rows.every((r) => isNonEmptyString(r))) {
      throw new Error(`Karta "${idRaw}": pole "rows" musí mít přesně 6 neprázdných řetězců.`);
    }

    const card = { ...rawCard };
    if (deckId === 'animals') {
      const habitat = card.habitatType !== undefined ? String(card.habitatType).trim().toLowerCase() : 'land';
      if (!VALID_HABITAT_TYPES.has(habitat)) {
        throw new Error(`Karta "${idRaw}": neplatný "habitatType" (${JSON.stringify(card.habitatType)}). Povoleno: "land", "marine", "both".`);
      }
      if (habitat !== 'land' && !(ctx.ANIMAL_HABITAT_TYPES && ctx.ANIMAL_HABITAT_TYPES[idRaw])) {
        addedHabitatLines.push(`      ${jsString(idRaw)}: ${jsString(habitat)}`);
      }

      if (card.rangeGeoJson !== undefined) {
        const cleanedGeo = sanitizeRangeGeoJson(card.rangeGeoJson, idRaw);
        newRanges.set(idRaw, cleanedGeo);
        delete card.rangeGeoJson;
      }
    }

    addedTupleLines.push(cardToBuiltinTupleLine(deckId, card));
    existingIds.add(idKey);
    existingNames.add(nameKey);
    addedCount += 1;
  }

  let rangesSavedCount = 0;
  if (addedCount > 0) {
    let updatedCode = appendItemsToBlock(code, rawVar, '[', ']', addedTupleLines, eol);
    if (deckId === 'animals' && addedHabitatLines.length > 0) {
      updatedCode = appendItemsToBlock(updatedCode, 'ANIMAL_HABITAT_TYPES', '{', '}', addedHabitatLines, eol);
    }
    const expectedCount = oldCount + addedCount;
    updatedCode = updateDeckMetaCounts(updatedCode, deckId, oldCount, expectedCount);

    // Verify generated JS parses and produces the exact expected deck count before saving
    const verifyCtx = { window: {} };
    vm.runInNewContext(updatedCode, verifyCtx, { filename: target.filePath });
    const actualCount = verifyCtx.DECK_CARDS?.[deckId]?.length;
    if (actualCount !== expectedCount) {
      throw new Error(`Ověření aktualizovaného builtin-decks.js selhalo: očekáváno ${expectedCount} karet pro "${deckId}", získáno ${actualCount}.`);
    }

    if (deckId === 'animals' && newRanges.size > 0) {
      const rangesObj = await readJsonFile(options.rangesFile, 'soubor areálů výskytu');
      if (!isPlainObject(rangesObj)) {
        throw new Error(`Soubor "${options.rangesFile}" musí obsahovat kořenový JSON objekt.`);
      }
      for (const [cardId, geo] of newRanges.entries()) {
        rangesObj[cardId] = geo;
        rangesSavedCount += 1;
      }
      await writeFile(options.rangesFile, JSON.stringify(rangesObj), 'utf8');
    }

    await writeFile(target.filePath, updatedCode, 'utf8');
  }

  const finalCount = oldCount + addedCount;
  console.log(`Přidáno karet do "${deckId}": ${addedCount}`);
  console.log(`Přeskočeno duplicit: ${skipped.length}`);
  for (const item of skipped) console.log(`  - ${item}`);
  if (deckId === 'animals') {
    console.log(`Uloženo rangeGeoJson do ${path.basename(options.rangesFile)}: ${rangesSavedCount}`);
  }
  console.log(`Nový celkový počet karet: ${finalCount}`);
  if (addedCount > 0) {
    console.log(`Doporučení: ověřte změny pomocí \`node scripts/check-decks.mjs --photos --deck ${deckId}\`.`);
  }
}

async function main() {
  const { positionals, options } = parseCliArgs(process.argv.slice(2));
  if (options.help || positionals.length === 0) {
    printHelp();
    return;
  }

  const command = positionals[0];
  if (command === '--list') {
    if (positionals.length !== 2) {
      console.error('Chyba: --list vyžaduje přesně jeden argument (<cil>).');
      printHelp();
      process.exitCode = 1;
      return;
    }
    await runList(positionals[1], options);
    return;
  }

  if (command === '--merge') {
    if (positionals.length !== 3) {
      console.error('Chyba: --merge vyžaduje přesně dva argumenty (<cil> <davka-soubor>).');
      printHelp();
      process.exitCode = 1;
      return;
    }
    await runMerge(positionals[1], positionals[2], options);
    return;
  }

  console.error(`Chyba: neznámý příkaz "${command}".`);
  printHelp();
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(`Chyba: ${err.message}`);
  process.exitCode = 1;
});
