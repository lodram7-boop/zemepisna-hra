---
name: pridat-karty
description: >-
  Tokenově úsporný postup pro přidávání nových karet do všech balíčků hry Svět na kartách
  (JSON balíčky v decks/ i 4 vestavěné balíčky v data/builtin-decks.js: Česko, Památky,
  Zvířata, Vlajky). Použij pokaždé, když uživatel napíše pokyn typu „přidej karty pro osobnosti“,
  „vygeneruj 20 karet pro kuchyni“, „doplň zvířata“ nebo `/pridat-karty <balíček> [počet]`.
---

# Přidání nových karet do balíčku (`/pridat-karty`)

## Mapování balíčků

- **JSON balíčky v `decks/`:**
  - **města / světová města** → `world-cities` (`decks/world-cities.json`)
  - **osobnosti / slavné osobnosti** → `personalities` (`decks/personalities.json`)
  - **kuchyně / jídla** → `world-cuisine` (`decks/world-cuisine.json`)
  - jakýkoliv budoucí soubor v `decks/index.json` → jeho `id` nebo cesta k souboru
- **Vestavěné balíčky v `data/builtin-decks.js`:**
  - **česko / česká místa** → `czechia`
  - **památky / divy světa** → `landmarks` (alias: `monuments`)
  - **zvířata / svět zvířat** → `animals`
  - **vlajky / státy světa** → `flags`
- **Výchozí počet**, pokud uživatel neuvede jinak:
  - běžné balíčky: **20 nových karet**,
  - **zvířata (`animals`)**: **12–15 nových karet**.

## Úspora tokenů (přísný zákaz)

- **NIKDY nečti celé soubory `decks/*.json`, `data/builtin-decks.js` ani `data/animal-ranges.json`** během generování karet.
- Všechny existující názvy, počty v kategoriích, definici `fields` i ukázkový formát získej výhradně přes `scripts/add-cards.mjs --list`.

## Postup

### Krok 1 — Přehled
Spusť:
```bash
node scripts/add-cards.mjs --list <id>
```
Z výstupu zjisti:
- existující názvy (`rows[0]`), abys nevytvářel duplicity,
- aktuální počty karet v jednotlivých kategoriích,
- definici `fields` (6 polí, vč. `cloze` a `blindMapMode`),
- přesnou strukturu ukázkové karty pro `decks/_batch.json` (a u `animals` i poznámku k `habitatType`, `rangeGeoJson` a povoleným `artType`).

### Krok 2 — Generování dávky (`decks/_batch.json`)
Vygeneruj požadovaný počet nových, unikátních a fakticky přesných karet jako JSON pole do `decks/_batch.json`:
- rozděl je **vyváženě napříč kategoriemi** (doplň přednostně méně zastoupené kategorie),
- nastav přesné souřadnice `lat`, `lon` (čísla); u balíčků s `mapType: "world"` nastav 3místný `countryNum` (ISO-3166-1 numeric string) odpovídající hlavní zemi karty,
- vyber funkční články `wikiCs` a `wikiEn` s reálnou fotkou (žádné vlajky, znaky, mapy ani koláže; u `flags` se fotky nekontrolují; u `czechia` lze volitelně použít `photoWikiCs`),
- napiš originální tajný fakt (v poli s `"cloze": true`) s přesně jedním vzorem `[[odpověď|nápověda]]`, který **neprozrazuje název karty (ani vyskloňovaný)** ani odpověď v okolním textu,
- zachovej správný `artType` daného balíčku,
- **speciálně pro Zvířata (`animals`):**
  - každá nová karta v `decks/_batch.json` musí obsahovat `"habitatType": "land" | "marine" | "both"`,
  - každá nová karta musí obsahovat realistický vektorový `"rangeGeoJson"` (`Polygon` nebo `MultiPolygon`) ve správném D3 winding order **bez přechodu přes antimeridián `±180°`** (pokud areál přechází Pacifik/±180°, rozděl ho na dva uzavřené polygony po `179.9°` a od `-179.9°`).

### Krok 3 — Sloučení
Spusť:
```bash
node scripts/add-cards.mjs --merge <id> decks/_batch.json
```
- Skript automaticky přeskočí duplicity podle `id` i `rows[0]` (case-insensitive).
- U vestavěných balíčků bezpečně upraví `data/builtin-decks.js`, aktualizuje počty v `DECK_META` a před zápisem ověří syntaxi i počet karet přes `node:vm`.
- U `animals` automaticky vyjme `rangeGeoJson` z objektu karty, zaokrouhlí souřadnice na 2 desetinná místa a uloží ho pod `card.id` do `data/animal-ranges.json`.

### Krok 4 — Kontrola struktury a fotek
Spusť:
```bash
node scripts/check-decks.mjs --photos --deck <id>
```
Pokud některá nová karta neprojde kontrolou struktury nebo nemá funkční fotku (nebo vrací koláž/SVG/vlajku/znak), rovnou ji oprav a kontrolu zopakuj, dokud neprojde s 0 chybami. (U `flags` skript kontrolu fotek z Wikipedie automaticky přeskočí.)

### Krok 5 — Úklid a report
1. Smaž dočasný soubor `decks/_batch.json`.
2. Stručně vypiš uživateli:
   - seznam přidaných karet (název + kategorie),
   - případné opravy fotek/údajů,
   - nový celkový počet karet v balíčku.
