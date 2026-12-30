# Přidání balíčku

1. Vytvořte soubor JSON v této složce, například `world-cities.json`.
2. Přidejte jeho název do pole v `index.json` (bez cest).
3. Nahrajte oba soubory do repozitáře. Aplikace načítá seznam i balíček při startu.

JSON musí být platný (bez komentářů) a mít `version: 1`, unikátní `id`,
`shortName`, `fullName`, `icon`, `mapType` (`world`, `czechia` nebo `range`),
`categoryLabel`, `secondaryLabel`, šest položek `fields` a pole `cards`.
Každá karta potřebuje unikátní `id`, `category` a přesně šest hodnot v `rows`;
pořadí odpovídá `fields`. `fields` podporují `key`, `icon`, `label`,
`diceLabel`, `cloze: true`, `tolerance: true` a `blindMapMode`
(`"country" | "world" | "range"`).
Pokud má pole nastavený `blindMapMode`, po hodu se hráčům na stolních kartách
zobrazí tlačítko pro otevření interaktivní slepé mapy.

Karty mohou mít `lat` a `lon`, `countryNum` (3místný ISO-3166-1 numeric string),
volitelné `mapBounds` (`[[minLon, minLat], [maxLon, maxLat]]` pro vlastní výřez
regionu ve slepé mapě státu), `wikiCs`, `wikiEn` nebo přímou adresu obrázku
`photoUrl`. Obrázky se při nedostupnosti nahradí vestavěnou SVG ilustrací podle
`artType` (podporované hodnoty: `"city"`, `"monument"`, `"portrait"`, `"food"`).
Pro tajný fakt použijte v řádku formát `[[odpověď|nápověda]]`; pro toleranci
±20 % označte odpovídající pole `tolerance: true`.
