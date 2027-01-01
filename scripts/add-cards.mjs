#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function printHelp() {
  console.log(`Použití:
  node scripts/add-cards.mjs --list <soubor>
  node scripts/add-cards.mjs --merge <cilovy-soubor> <davka-soubor>
  node scripts/add-cards.mjs --help

Příkazy:
  --list <soubor>
      Vypíše kompaktní souhrn balíčku (počet karet, kategorie, jednořádkový
      seznam existujících rows[0], definici fields a 1 ukázkovou kartu).

  --merge <cilovy-soubor> <davka-soubor>
      Načte pole nových karet z <davka-soubor> (buď [...] nebo { "cards": [...] }),
      přeskočí duplicity podle id nebo rows[0] (bez ohledu na velikost písmen),
      přidá nové karty do <cilovy-soubor> a bezpečně jej uloží.

Příklady:
  node scripts/add-cards.mjs --list decks/world-cities.json
  node scripts/add-cards.mjs --merge decks/world-cities.json decks/_batch.json`);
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

function validateDeckObject(deck, filePath) {
  if (!isPlainObject(deck)) {
    throw new Error(`Cílový soubor "${filePath}" musí obsahovat kořenový JSON objekt.`);
  }
  if (!Array.isArray(deck.cards)) {
    throw new Error(`Cílový soubor "${filePath}" neobsahuje pole "cards".`);
  }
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

async function runList(targetArg) {
  const targetPath = path.resolve(targetArg);
  const deck = await readJsonFile(targetPath, 'soubor balíčku');
  validateDeckObject(deck, targetPath);

  if (!Array.isArray(deck.fields)) {
    throw new Error(`Soubor "${targetPath}" neobsahuje pole "fields".`);
  }

  const fullName = isNonEmptyString(deck.fullName) ? deck.fullName.trim() : path.basename(targetPath);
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
}

function extractIncomingCards(batchData, batchPath) {
  if (Array.isArray(batchData)) {
    return batchData;
  }
  if (isPlainObject(batchData) && Array.isArray(batchData.cards)) {
    return batchData.cards;
  }
  throw new Error(
    `Dávkový soubor "${batchPath}" musí obsahovat pole karet ([...]) nebo objekt s polem "cards".`
  );
}

async function runMerge(targetArg, batchArg) {
  const targetPath = path.resolve(targetArg);
  const batchPath = path.resolve(batchArg);

  const deck = await readJsonFile(targetPath, 'cílový balíček');
  validateDeckObject(deck, targetPath);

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

  const existingIds = new Set();
  const existingNames = new Set();
  for (const card of deck.cards) {
    if (!isPlainObject(card)) continue;
    if (isNonEmptyString(card.id)) {
      existingIds.add(card.id.trim().toLowerCase());
    }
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
    const serialized = `${JSON.stringify(deck, null, 2)}\n`;
    await writeFile(targetPath, serialized, 'utf8');
  }

  console.log(`Přidáno karet: ${added.length}`);
  console.log(`Přeskočeno duplicit: ${skipped.length}`);
  if (skipped.length > 0) {
    for (const item of skipped) {
      console.log(`  - ${item}`);
    }
  }
  console.log(`Nový celkový počet karet: ${deck.cards.length}`);
  if (added.length > 0) {
    console.log('Doporučení: ověřte změny pomocí `node scripts/check-decks.mjs --photos`.');
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    printHelp();
    process.exit(0);
  }

  const command = args[0];
  if (command === '--list') {
    if (args.length !== 2 || !args[1]) {
      console.error('Chyba: --list vyžaduje přesně jeden argument (<soubor>).');
      printHelp();
      process.exit(1);
    }
    await runList(args[1]);
    return;
  }

  if (command === '--merge') {
    if (args.length !== 3 || !args[1] || !args[2]) {
      console.error('Chyba: --merge vyžaduje přesně dva argumenty (<cilovy-soubor> <davka-soubor>).');
      printHelp();
      process.exit(1);
    }
    await runMerge(args[1], args[2]);
    return;
  }

  console.error(`Chyba: neznámý příkaz "${command}".`);
  printHelp();
  process.exit(1);
}

main().catch((err) => {
  console.error(`Chyba: ${err.message}`);
  process.exit(1);
});
