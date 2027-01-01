# Projektová pravidla: Svět na kartách (`zemepisna-hra`)

## Přidávání nových karet do balíčků

Pokaždé, když uživatel napíše pokyn typu „přidej karty pro osobnosti“, „vygeneruj 20 karet pro kuchyni“, „doplň zvířata“, „přidej památky“ nebo `/pridat-karty <balíček> [počet]`, postupuj přesně podle tohoto pravidla (podrobný runbook je také v [SKILL.md](.agents/skills/pridat-karty/SKILL.md)).

### Mapování balíčků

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

### Úspora tokenů (přísný zákaz)

- **NIKDY nečti celé soubory `decks/*.json`, `data/builtin-decks.js` ani `data/animal-ranges.json`** během generování karet.
- Veškerý přehled o existujících kartách a schématu získávej výhradně přes `node scripts/add-cards.mjs --list <id>`.

### Povinný postup (5 kroků)

1. **Přehled:** Spusť `node scripts/add-cards.mjs --list <id>`, abys zjistil existující názvy, počty v kategoriích, definici `fields` a ukázkovou kartu ve formátu pro `decks/_batch.json`.
2. **Generování:** Vygeneruj požadovaný počet nových, unikátních a fakticky přesných karet do `decks/_batch.json`:
   - vyvážené napříč kategoriemi (podle aktuálních počtů z kroku 1),
   - přesné `lat`/`lon` (a 3místný `countryNum` u balíčků s `mapType: "world"`),
   - funkční články `wikiCs` a `wikiEn` s reálnou fotkou (žádné vlajky, znaky ani koláže; u `flags` se fotky přeskočí; u `czechia` lze volitelně nastavit `photoWikiCs`),
   - originální tajný fakt `[[odpověď|nápověda]]` v poli s `"cloze": true`, který neprozrazuje název karty (ani vyskloňovaný) ani odpověď v okolním textu,
   - **speciálně pro Zvířata (`animals`)**: každá nová karta v `decks/_batch.json` musí obsahovat `"habitatType"` (`"land" | "marine" | "both"`) a realistický vektorový `"rangeGeoJson"` (`Polygon` nebo `MultiPolygon` ve správném D3 winding order bez přechodu přes antimeridián `±180°`).
3. **Sloučení:** Spusť `node scripts/add-cards.mjs --merge <id> decks/_batch.json` (u `animals` skript automaticky vyjme `rangeGeoJson`, zaokrouhlí souřadnice na 2 desetinná místa a zapíše ho do `data/animal-ranges.json`).
4. **Kontrola:** Spusť `node scripts/check-decks.mjs --photos --deck <id>`. Pokud některá nová karta neprojde strukturou nebo nemá funkční fotku, rovnou ji oprav a kontrolu zopakuj (do 0 chyb).
5. **Úklid a report:** Smaž `decks/_batch.json` a stručně vypiš seznam přidaných karet + nový celkový počet karet v balíčku.
