'use strict';

    /* =========================================================================
       1. SVG IKONY (věrné symboly pro rub karty, legendu i 3D kostku)
       ========================================================================= */
    var CARD_ICONS = {
      // Vlajky světa (původní 6 ikon beze změny)
      country: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4v16"/><path d="M5 5h11l-2.2 4L16 13H5"/></svg>`,
      capital: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 20V10h14v10"/><path d="M9 20v-5h6v5"/><path d="M3 10l9-6 9 6"/></svg>`,
      continent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/></svg>`,
      neighbors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M9.7 10.1L6.7 7.5"/><path d="M14.3 10.1l3-2.6"/><path d="M9.7 13.9l-3 2.6"/><path d="M14.3 13.9l3 2.6"/></svg>`,
      languages: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9l-4 3v-3H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M17 10h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2h-4"/></svg>`,
      currency: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M7 9.5v5"/><path d="M17 9.5v5"/></svg>`,

      // Česko na kartách
      pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>`,
      region: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5L9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/></svg>`,
      crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18"/><path d="M4 15l1.5-8 4.5 4 2-6 2 6 4.5-4L20 15H4z"/></svg>`,
      riverMountain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16l5.5-9 4 6 2.5-3.5L21 16"/><path d="M3 20c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/></svg>`,
      elevation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M7 20v-6"/><path d="M12 20V9"/><path d="M17 20V5"/><path d="M14.5 7.5L17 5l2.5 2.5"/></svg>`,
      landmarkStar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3"/></svg>`,

      // Památky a divy světa
      monument: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 17h14"/><path d="M7 17V9"/><path d="M12 17V9"/><path d="M17 17V9"/><path d="M4 9h16l-8-5-8 5z"/></svg>`,
      era: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 21h12"/><path d="M7 3v3.5c0 2.2 2.2 4 5 5.5-2.8 1.5-5 3.3-5 5.5V21"/><path d="M17 3v3.5c0 2.2-2.2 4-5 5.5 2.8 1.5 5 3.3 5 5.5V21"/></svg>`,
      artStyle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4.5a4.5 4.5 0 0 0 0-9H12z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/><circle cx="7.5" cy="14.5" r="1"/></svg>`,

      // Svět zvířat
      paw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="9.5" r="2"/><circle cx="10.5" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="18" cy="9.5" r="2"/><path d="M8 16.5c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5c0 1.8-1.3 2.5-2.5 2.5-.8 0-1.2-.4-1.5-.4s-.7.4-1.5.4C9.3 19 8 18.3 8 16.5z"/></svg>`,
      taxonomy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L3 8l9 5 9-5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 18l9 5 9-5"/></svg>`,
      lifespan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
      diet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c2-7 8-13 15-14-1 7-7 13-14 14H5z"/><path d="M5 19l6-6"/></svg>`,
      trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v5"/><path d="M8 20h8"/></svg>`
    };

    var CONTINENTS = [
      'all',
      'Evropa',
      'Asie',
      'Afrika',
      'Severní Amerika',
      'Jižní Amerika',
      'Austrálie a Oceánie'
    ];

    var CZECH_REGIONS = [
      'all',
      'Hlavní město Praha',
      'Středočeský kraj',
      'Jihočeský kraj',
      'Plzeňský kraj',
      'Karlovarský kraj',
      'Ústecký kraj',
      'Liberecký kraj',
      'Královéhradecký kraj',
      'Pardubický kraj',
      'Kraj Vysočina',
      'Jihomoravský kraj',
      'Olomoucký kraj',
      'Zlínský kraj',
      'Moravskoslezský kraj'
    ];

    var ANIMAL_CLASSES = [
      'all',
      'Savec',
      'Pták',
      'Plaz',
      'Ryba',
      'Obojživelník',
      'Hmyz a bezobratlí'
    ];

    /* =========================================================================
       1B. METADATA 4 TEMATICKÝCH BALÍČKŮ
       ========================================================================= */
    var DECK_META = {
      flags: {
        id: 'flags',
        mapType: 'world',
        mediaType: 'flag',
        shortName: 'Vlajky',
        fullName: 'Vlajky světa',
        icon: '🌍',
        subtitle: '197 států světa • klikni na kartu a otoč ji',
        itemGenitive: 'států',
        allOptionLabel: '🌍 Celý svět (197 států)',
        categoryLabel: 'Kontinent',
        categories: CONTINENTS,
        searchPlaceholder: 'Hledat stát, hlavní město, měnu nebo jazyk...',
        resetFrontLabel: '🏳️ Jen vlajky',
        tableDesc: 'Polož tablet doprostřed stolu. Každý hráč dostane vlastní náhodnou kupičku vlajek otočenou k sobě tak, aby <strong>nikdo neměl stejnou kartu</strong>. 3D kostka uprostřed vylosuje, který údaj se hádá.',
        fields: [
          { key: 'country',   icon: 'country',   label: 'Název státu',    diceLabel: 'Název státu' },
          { key: 'capital',   icon: 'capital',   label: 'Hlavní město',   diceLabel: 'Hlavní město' },
          { key: 'continent', icon: 'continent', label: 'Kontinent',      diceLabel: 'Kontinent' },
          { key: 'neighbors', icon: 'neighbors', label: 'Počet sousedů',  diceLabel: 'Počet sousedů' },
          { key: 'languages', icon: 'languages', label: 'Úřední jazyky',  diceLabel: 'Jazyk' },
          { key: 'currency',  icon: 'currency',  label: 'Měna',           diceLabel: 'Měna' }
        ]
      },
      czechia: {
        id: 'czechia',
        mapType: 'czechia',
        shortName: 'Česko',
        fullName: 'Česko na kartách',
        icon: '🇨🇿',
        subtitle: '93 míst, měst, hradů a hor ČR • klikni a otoč kartu',
        itemGenitive: 'míst ČR',
        allOptionLabel: '🇨🇿 Celá Česká republika (93 karet)',
        categoryLabel: 'Kraj',
        categories: CZECH_REGIONS,
        searchPlaceholder: 'Hledat město, hrad, horu, kraj, řeku nebo zajímavost...',
        resetFrontLabel: '🖼️ Jen obrázky',
        tableDesc: 'Polož tablet doprostřed stolu. Každý hráč dostane vlastní náhodnou kupičku českých míst otočenou k sobě tak, aby <strong>nikdo neměl stejnou kartu</strong>. 3D kostka uprostřed vylosuje, který údaj se hádá.',
        hasClozeFact: true,
        fields: [
          { key: 'place',      icon: 'pin',           label: 'Název místa / města',      diceLabel: 'Název místa' },
          { key: 'region',     icon: 'region',        label: 'Kraj',                     diceLabel: 'Kraj' },
          { key: 'land',       icon: 'crown',         label: 'Historická země',          diceLabel: 'Historická země' },
          { key: 'geo',        icon: 'riverMountain', label: 'Řeka nebo pohoří',         diceLabel: 'Řeka / pohoří' },
          { key: 'stat',       icon: 'elevation',     label: 'Obyvatelé / výška (±20 %)', diceLabel: 'Obyv. / výška (±20 %)', tolerance: true },
          { key: 'highlight',  icon: 'landmarkStar',  label: 'Doplň tajný fakt',         diceLabel: 'Doplň tajný fakt', cloze: true }
        ]
      },
      landmarks: {
        id: 'landmarks',
        mapType: 'world',
        shortName: 'Památky',
        fullName: 'Památky a divy světa',
        icon: '🏛️',
        subtitle: '92 slavných památek a divů světa • klikni a otoč kartu',
        itemGenitive: 'památek',
        allOptionLabel: '🏛️ Celý svět (92 památek)',
        categoryLabel: 'Kontinent',
        categories: CONTINENTS,
        searchPlaceholder: 'Hledat památku, stát, město, období nebo umělecký směr...',
        resetFrontLabel: '🖼️ Jen obrázky',
        tableDesc: 'Polož tablet doprostřed stolu. Každý hráč dostane vlastní náhodnou kupičku památek otočenou k sobě tak, aby <strong>nikdo neměl stejnou kartu</strong>. 3D kostka uprostřed vylosuje, který údaj se hádá.',
        fields: [
          { key: 'landmark',  icon: 'monument',  label: 'Název památky',    diceLabel: 'Název památky' },
          { key: 'country',   icon: 'country',   label: 'Stát',             diceLabel: 'Stát' },
          { key: 'city',      icon: 'pin',       label: 'Město / oblast',   diceLabel: 'Město / oblast' },
          { key: 'continent', icon: 'continent', label: 'Kontinent',        diceLabel: 'Kontinent' },
          { key: 'era',       icon: 'era',       label: 'Období vzniku',    diceLabel: 'Období vzniku' },
          { key: 'artStyle',  icon: 'artStyle',  label: 'Umělecký směr',    diceLabel: 'Umělecký směr' }
        ]
      },
      animals: {
        id: 'animals',
        mapType: 'range',
        imageFit: 'contain',
        shortName: 'Zvířata',
        fullName: 'Svět zvířat',
        icon: '🐾',
        subtitle: '92 fascinujících zvířat světa • klikni a otoč kartu',
        itemGenitive: 'zvířat',
        allOptionLabel: '🐾 Všechny třídy zvířat (92 karet)',
        categoryLabel: 'Třída zvířat',
        categories: ANIMAL_CLASSES,
        searchPlaceholder: 'Hledat zvíře, třídu, oblast, dobu dožití nebo potravu...',
        resetFrontLabel: '🖼️ Jen obrázky',
        tableDesc: 'Polož tablet doprostřed stolu. Každý hráč dostane vlastní náhodnou kupičku zvířat otočenou k sobě tak, aby <strong>nikdo neměl stejnou kartu</strong>. 3D kostka uprostřed vylosuje, který údaj se hádá.',
        hasClozeFact: true,
        fields: [
          { key: 'animal',   icon: 'paw',       label: 'Název zvířete',        diceLabel: 'Název zvířete' },
          { key: 'cls',      icon: 'taxonomy',  label: 'Třída',                diceLabel: 'Třída' },
          { key: 'range',    icon: 'continent', label: 'Oblast výskytu',       diceLabel: 'Oblast výskytu' },
          { key: 'lifespan', icon: 'lifespan',  label: 'Doba dožití',          diceLabel: 'Doba dožití' },
          { key: 'diet',     icon: 'diet',      label: 'Potrava',              diceLabel: 'Potrava' },
          { key: 'record',   icon: 'trophy',    label: 'Doplň tajný fakt',     diceLabel: 'Doplň tajný fakt', cloze: true }
        ]
      }
    };

    /* =========================================================================
       2. KOMPLETNÍ DATABÁZE 197 STÁTŮ SVĚTA
       Formát položky: [code, num, name, capital, continent, neighbors, languages, currency, lat, lon]
       ========================================================================= */
    var RAW_COUNTRIES = [
      // Austrálie a Oceánie (14) – Nový Zéland první podle předlohy
      ['nz','554','Nový Zéland','Wellington','Austrálie a Oceánie',0,'angličtina, maorština','novozélandský dolar (NZD)',-41.3,174.8],
      ['au','036','Austrálie','Canberra','Austrálie a Oceánie',0,'angličtina','australský dolar (AUD)',-25.3,133.8],
      ['fj','242','Fidži','Suva','Austrálie a Oceánie',0,'angličtina, fidžijština, hindština','fidžijský dolar (FJD)',-17.7,178.1],
      ['ki','296','Kiribati','Jižní Tarawa','Austrálie a Oceánie',0,'angličtina, kiribatština','australský dolar (AUD)',1.3,173.0],
      ['mh','584','Marshallovy ostrovy','Majuro','Austrálie a Oceánie',0,'marshallština, angličtina','americký dolar (USD)',7.1,171.2],
      ['fm','583','Mikronésie','Palikir','Austrálie a Oceánie',0,'angličtina','americký dolar (USD)',6.9,158.2],
      ['nr','520','Nauru','Yaren','Austrálie a Oceánie',0,'nauruština, angličtina','australský dolar (AUD)',-0.5,166.9],
      ['pw','585','Palau','Ngerulmud','Austrálie a Oceánie',0,'palauština, angličtina','americký dolar (USD)',7.5,134.6],
      ['pg','598','Papua Nová Guinea','Port Moresby','Austrálie a Oceánie',1,'angličtina, tok pisin, hiri motu','kina (PGK)',-6.3,143.9],
      ['ws','882','Samoa','Apia','Austrálie a Oceánie',0,'samojština, angličtina','tala (WST)',-13.8,-172.1],
      ['sb','090','Šalamounovy ostrovy','Honiara','Austrálie a Oceánie',0,'angličtina','dolar Šalamounových ostrovů (SBD)',-9.6,160.2],
      ['to','776','Tonga','Nuku\'alofa','Austrálie a Oceánie',0,'tonžština, angličtina','pa\'anga (TOP)',-21.2,-175.2],
      ['tv','798','Tuvalu','Funafuti','Austrálie a Oceánie',0,'tuvalština, angličtina','australský dolar (AUD)',-8.5,179.2],
      ['vu','548','Vanuatu','Port Vila','Austrálie a Oceánie',0,'bislamština, angličtina, francouzština','vatu (VUV)',-15.4,166.9],

      // Evropa (46)
      ['al','008','Albánie','Tirana','Evropa',4,'albánština','lek (ALL)',41.2,20.2],
      ['ad','020','Andorra','Andorra la Vella','Evropa',2,'katalánština','euro (EUR)',42.5,1.5],
      ['be','056','Belgie','Brusel','Evropa',4,'nizozemština, francouzština, němčina','euro (EUR)',50.5,4.5],
      ['by','112','Bělorusko','Minsk','Evropa',5,'běloruština, ruština','běloruský rubl (BYN)',53.7,27.9],
      ['ba','070','Bosna a Hercegovina','Sarajevo','Evropa',3,'bosenština, chorvatština, srbština','konvertibilní marka (BAM)',43.9,17.7],
      ['bg','100','Bulharsko','Sofie','Evropa',5,'bulharština','lev (BGN)',42.7,25.5],
      ['me','499','Černá Hora','Podgorica','Evropa',5,'černohorština','euro (EUR)',42.7,19.4],
      ['cz','203','Česko','Praha','Evropa',4,'čeština','česká koruna (CZK)',49.8,15.5],
      ['dk','208','Dánsko','Kodaň','Evropa',1,'dánština','dánská koruna (DKK)',56.3,9.5],
      ['ee','233','Estonsko','Tallinn','Evropa',2,'estonština','euro (EUR)',58.6,25.0],
      ['fi','246','Finsko','Helsinky','Evropa',3,'finština, švédština','euro (EUR)',61.9,25.7],
      ['fr','250','Francie','Paříž','Evropa',8,'francouzština','euro (EUR)',46.2,2.2],
      ['hr','191','Chorvatsko','Záhřeb','Evropa',5,'chorvatština','euro (EUR)',45.1,15.2],
      ['ie','372','Irsko','Dublin','Evropa',1,'irština, angličtina','euro (EUR)',53.4,-8.2],
      ['is','352','Island','Reykjavík','Evropa',0,'islandština','islandská koruna (ISK)',64.9,-19.0],
      ['it','380','Itálie','Řím','Evropa',6,'italština','euro (EUR)',41.9,12.6],
      ['xk','383','Kosovo','Priština','Evropa',4,'albánština, srbština','euro (EUR)',42.6,20.9],
      ['cy','196','Kypr','Nikósie','Evropa',0,'řečtina, turečtina','euro (EUR)',35.1,33.4],
      ['li','438','Lichtenštejnsko','Vaduz','Evropa',2,'němčina','švýcarský frank (CHF)',47.2,9.6],
      ['lt','440','Litva','Vilnius','Evropa',4,'litevština','euro (EUR)',55.2,23.9],
      ['lv','428','Lotyšsko','Riga','Evropa',4,'lotyština','euro (EUR)',56.9,24.6],
      ['lu','442','Lucembursko','Lucemburk','Evropa',3,'lucemburština, francouzština, němčina','euro (EUR)',49.8,6.1],
      ['hu','348','Maďarsko','Budapešť','Evropa',7,'maďarština','forint (HUF)',47.2,19.5],
      ['mt','470','Malta','Valletta','Evropa',0,'maltština, angličtina','euro (EUR)',35.9,14.4],
      ['md','498','Moldavsko','Kišiněv','Evropa',2,'rumunština','moldavský leu (MDL)',47.4,28.4],
      ['mc','492','Monako','Monako','Evropa',1,'francouzština','euro (EUR)',43.7,7.4],
      ['de','276','Německo','Berlín','Evropa',9,'němčina','euro (EUR)',51.2,10.5],
      ['nl','528','Nizozemsko','Amsterdam','Evropa',2,'nizozemština','euro (EUR)',52.1,5.3],
      ['no','578','Norsko','Oslo','Evropa',3,'norština','norská koruna (NOK)',60.5,8.5],
      ['pl','616','Polsko','Varšava','Evropa',7,'polština','polský zlotý (PLN)',51.9,19.1],
      ['pt','620','Portugalsko','Lisabon','Evropa',1,'portugalština','euro (EUR)',39.4,-8.2],
      ['at','040','Rakousko','Vídeň','Evropa',8,'němčina','euro (EUR)',47.5,14.6],
      ['ro','642','Rumunsko','Bukurešť','Evropa',5,'rumunština','rumunský leu (RON)',45.9,25.0],
      ['ru','643','Rusko','Moskva','Evropa / Asie',14,'ruština','ruský rubl (RUB)',61.5,105.3],
      ['gr','300','Řecko','Athény','Evropa',4,'řečtina','euro (EUR)',39.1,21.8],
      ['sm','674','San Marino','San Marino','Evropa',1,'italština','euro (EUR)',43.9,12.5],
      ['mk','807','Severní Makedonie','Skopje','Evropa',5,'makedonština, albánština','makedonský denár (MKD)',41.6,21.7],
      ['sk','703','Slovensko','Bratislava','Evropa',5,'slovenština','euro (EUR)',48.7,19.7],
      ['si','705','Slovinsko','Lublaň','Evropa',4,'slovinština','euro (EUR)',46.2,15.0],
      ['gb','826','Spojené království','Londýn','Evropa',1,'angličtina','britská libra (GBP)',55.4,-3.4],
      ['rs','688','Srbsko','Bělehrad','Evropa',8,'srbština','srbský dinár (RSD)',44.0,21.0],
      ['es','724','Španělsko','Madrid','Evropa',5,'španělština','euro (EUR)',40.5,-3.7],
      ['se','752','Švédsko','Stockholm','Evropa',2,'švédština','švédská koruna (SEK)',60.1,18.6],
      ['ch','756','Švýcarsko','Bern','Evropa',5,'němčina, francouzština, italština, rétorománština','švýcarský frank (CHF)',46.8,8.2],
      ['ua','804','Ukrajina','Kyjev','Evropa',7,'ukrajinština','hřivna (UAH)',48.4,31.2],
      ['va','336','Vatikán','Vatikán','Evropa',1,'italština, latina','euro (EUR)',41.9,12.45],

      // Asie (48)
      ['af','004','Afghánistán','Kábul','Asie',6,'paštština, darí','afghání (AFN)',33.9,67.7],
      ['am','051','Arménie','Jerevan','Asie',4,'arménština','dram (AMD)',40.1,45.0],
      ['az','031','Ázerbájdžán','Baku','Evropa / Asie',5,'ázerbájdžánština','manat (AZN)',40.1,47.6],
      ['bh','048','Bahrajn','Manáma','Asie',0,'arabština','bahrajnský dinár (BHD)',26.1,50.6],
      ['bd','050','Bangladéš','Dháka','Asie',2,'bengálština','taka (BDT)',23.7,90.4],
      ['bt','064','Bhútán','Thimbú','Asie',2,'dzongkha','ngultrum (BTN)',27.5,90.4],
      ['bn','096','Brunej','Bandar Seri Begawan','Asie',1,'malajština','brunejský dolar (BND)',4.5,114.7],
      ['cn','156','Čína','Peking','Asie',14,'čínština','čínský jüan (CNY)',35.9,104.2],
      ['ph','608','Filipíny','Manila','Asie',0,'filipínština, angličtina','filipínské peso (PHP)',12.9,121.8],
      ['ge','268','Gruzie','Tbilisi','Evropa / Asie',4,'gruzínština','lari (GEL)',42.3,43.4],
      ['in','356','Indie','Nové Dillí','Asie',7,'hindština, angličtina','indická rupie (INR)',20.6,78.9],
      ['id','360','Indonésie','Jakarta','Asie',3,'indonéština','indonéská rupie (IDR)',-0.8,113.9],
      ['iq','368','Irák','Bagdád','Asie',6,'arabština, kurdština','irácký dinár (IQD)',33.2,43.7],
      ['ir','364','Írán','Teherán','Asie',7,'perština','íránský rijál (IRR)',32.4,53.7],
      ['il','376','Izrael','Jeruzalém','Asie',4,'hebrejština','nový izraelský šekel (ILS)',31.0,34.9],
      ['jp','392','Japonsko','Tokio','Asie',0,'japonština','japonský jen (JPY)',36.2,138.3],
      ['ye','887','Jemen','San\'á','Asie',2,'arabština','jemenský rijál (YER)',15.6,48.5],
      ['kr','410','Jižní Korea','Soul','Asie',1,'korejština','jihokorejský won (KRW)',35.9,127.8],
      ['jo','400','Jordánsko','Ammán','Asie',4,'arabština','jordánský dinár (JOD)',30.6,36.2],
      ['kh','116','Kambodža','Phnompenh','Asie',3,'khmerština','riel (KHR)',12.6,105.0],
      ['qa','634','Katar','Dauhá','Asie',1,'arabština','katarský rijál (QAR)',25.4,51.2],
      ['kz','398','Kazachstán','Astana','Evropa / Asie',5,'kazaština, ruština','tenge (KZT)',48.0,66.9],
      ['kw','414','Kuvajt','Kuvajt','Asie',2,'arabština','kuvajtský dinár (KWD)',29.3,47.5],
      ['kg','417','Kyrgyzstán','Biškek','Asie',4,'kyrgyzština, ruština','som (KGS)',41.2,74.8],
      ['la','418','Laos','Vientiane','Asie',5,'laoština','kip (LAK)',19.9,102.5],
      ['lb','422','Libanon','Bejrút','Asie',2,'arabština','libanonská libra (LBP)',33.9,35.9],
      ['my','458','Malajsie','Kuala Lumpur','Asie',3,'malajština','ringgit (MYR)',4.2,101.9],
      ['mv','462','Maledivy','Malé','Asie',0,'maledivština','rufiyaa (MVR)',3.2,73.2],
      ['mn','496','Mongolsko','Ulánbátar','Asie',2,'mongolština','tugrik (MNT)',46.9,103.8],
      ['mm','104','Myanmar','Neipyijto','Asie',5,'barmština','kyat (MMK)',21.9,95.9],
      ['np','524','Nepál','Káthmándú','Asie',2,'nepálština','nepálská rupie (NPR)',28.4,84.1],
      ['om','512','Omán','Maskat','Asie',3,'arabština','ománský rijál (OMR)',21.5,55.9],
      ['pk','586','Pákistán','Islámábád','Asie',4,'urdština, angličtina','pákistánská rupie (PKR)',30.4,69.3],
      ['ps','275','Palestina','Rámaláh','Asie',3,'arabština','izraelský šekel, jordánský dinár','31.9','35.2'],
      ['sa','682','Saúdská Arábie','Rijád','Asie',7,'arabština','saúdský rijál (SAR)',23.9,45.1],
      ['kp','408','Severní Korea','Pchjongjang','Asie',3,'korejština','severokorejský won (KPW)',40.3,127.5],
      ['sg','702','Singapur','Singapur','Asie',0,'angličtina, malajština, čínština, tamilština','singapurský dolar (SGD)',1.35,103.8],
      ['ae','784','Spojené arabské emiráty','Abú Zabí','Asie',2,'arabština','dirham SAE (AED)',23.4,53.8],
      ['lk','144','Srí Lanka','Šrí Džajavardanapura Kotte','Asie',0,'sinhálština, tamilština','srílanská rupie (LKR)',7.9,80.8],
      ['sy','760','Sýrie','Damašek','Asie',5,'arabština','syrská libra (SYP)',34.8,39.0],
      ['tj','762','Tádžikistán','Dušanbe','Asie',4,'tádžičtina','somoni (TJS)',38.9,71.3],
      ['tw','158','Tchaj-wan','Tchaj-pej','Asie',0,'čínština','nový tchajwanský dolar (TWD)',23.7,121.0],
      ['th','764','Thajsko','Bangkok','Asie',4,'thajština','baht (THB)',15.9,100.9],
      ['tr','792','Turecko','Ankara','Evropa / Asie',8,'turečtina','turecká lira (TRY)',39.0,35.2],
      ['tm','795','Turkmenistán','Ašchabad','Asie',4,'turkmenština','turkmenský manat (TMT)',38.9,59.6],
      ['uz','860','Uzbekistán','Taškent','Asie',5,'uzbečtina','uzbecký som (UZS)',41.4,64.6],
      ['vn','704','Vietnam','Hanoj','Asie',3,'vietnamština','dong (VND)',14.1,108.3],
      ['tl','626','Východní Timor','Dili','Asie',1,'portugalština, tetum','americký dolar (USD)',-8.9,125.7],

      // Afrika (54)
      ['dz','012','Alžírsko','Alžír','Afrika',7,'arabština, berberština','alžírský dinár (DZD)',28.0,1.7],
      ['ao','024','Angola','Luanda','Afrika',4,'portugalština','kwanza (AOA)',-11.2,17.9],
      ['bj','204','Benin','Porto-Novo','Afrika',4,'francouzština','CFA frank (XOF)',9.3,2.3],
      ['bw','072','Botswana','Gaborone','Afrika',4,'angličtina, tswanština','pula (BWP)',-22.3,24.7],
      ['bf','854','Burkina Faso','Ouagadougou','Afrika',6,'francouzština','CFA frank (XOF)',12.2,-1.6],
      ['bi','108','Burundi','Gitega','Afrika',3,'kirundština, francouzština, angličtina','burundský frank (BIF)',-3.4,29.9],
      ['td','148','Čad','N\'Djamena','Afrika',6,'francouzština, arabština','CFA frank (XAF)',15.5,18.7],
      ['cd','180','Demokratická republika Kongo','Kinshasa','Afrika',9,'francouzština','konžský frank (CDF)',-4.0,21.8],
      ['dj','262','Džibutsko','Džibuti','Afrika',3,'francouzština, arabština','džibutský frank (DJF)',11.8,42.6],
      ['eg','818','Egypt','Káhira','Afrika',4,'arabština','egyptská libra (EGP)',26.8,30.8],
      ['er','232','Eritrea','Asmara','Afrika',3,'tigrinština, arabština, angličtina','nakfa (ERN)',15.2,39.8],
      ['sz','748','Eswatini','Mbabane','Afrika',2,'svazijština, angličtina','lilangeni (SZL)',-26.5,31.5],
      ['et','231','Etiopie','Addis Abeba','Afrika',6,'amharština','birr (ETB)',9.1,40.5],
      ['ga','266','Gabon','Libreville','Afrika',3,'francouzština','CFA frank (XAF)',-0.8,11.6],
      ['gm','270','Gambie','Banjul','Afrika',1,'angličtina','dalasi (GMD)',13.4,-15.3],
      ['gh','288','Ghana','Accra','Afrika',3,'angličtina','cedi (GHS)',7.9,-1.0],
      ['gn','324','Guinea','Konakry','Afrika',6,'francouzština','guinejský frank (GNF)',9.9,-9.7],
      ['gw','624','Guinea-Bissau','Bissau','Afrika',2,'portugalština','CFA frank (XOF)',11.8,-15.2],
      ['za','710','Jihoafrická republika','Pretorie','Afrika',6,'angličtina, zuluština, afrikánština aj.','jihoafrický rand (ZAR)',-30.6,22.9],
      ['ss','728','Jižní Súdán','Džuba','Afrika',6,'angličtina','jihosúdánská libra (SSP)',6.9,31.3],
      ['cm','120','Kamerun','Yaoundé','Afrika',6,'francouzština, angličtina','CFA frank (XAF)',7.4,12.4],
      ['cv','132','Kapverdy','Praia','Afrika',0,'portugalština','kapverdské escudo (CVE)',16.5,-23.0],
      ['ke','404','Keňa','Nairobi','Afrika',5,'svahilština, angličtina','keňský šilink (KES)',-0.02,37.9],
      ['km','174','Komory','Moroni','Afrika',0,'komorština, arabština, francouzština','komorský frank (KMF)',-11.6,43.3],
      ['cg','178','Kongo','Brazzaville','Afrika',5,'francouzština','CFA frank (XAF)',-0.2,15.8],
      ['ls','426','Lesotho','Maseru','Afrika',1,'sesothština, angličtina','loti (LSL)',-29.6,28.2],
      ['lr','430','Libérie','Monrovia','Afrika',3,'angličtina','liberijský dolar (LRD)',6.4,-9.4],
      ['ly','434','Libye','Tripolis','Afrika',6,'arabština','libyjský dinár (LYD)',26.3,17.2],
      ['mg','450','Madagaskar','Antananarivo','Afrika',0,'malgaština, francouzština','ariary (MGA)',-18.8,46.9],
      ['mw','454','Malawi','Lilongwe','Afrika',3,'angličtina, čičevština','malawiská kwacha (MWK)',-13.3,34.3],
      ['ml','466','Mali','Bamako','Afrika',7,'bambarština aj.','CFA frank (XOF)',17.6,-4.0],
      ['ma','504','Maroko','Rabat','Afrika',3,'arabština, berberština','marocký dirham (MAD)',31.8,-7.1],
      ['mu','480','Mauricius','Port Louis','Afrika',0,'angličtina, francouzština','mauricijská rupie (MUR)',-20.3,57.6],
      ['mr','478','Mauritánie','Nuakšott','Afrika',4,'arabština','ugíja (MRU)',21.0,-10.9],
      ['mz','508','Mosambik','Maputo','Afrika',6,'portugalština','metical (MZN)',-18.7,35.5],
      ['na','516','Namibie','Windhoek','Afrika',4,'angličtina','namibijský dolar (NAD)',-22.9,18.5],
      ['ne','562','Niger','Niamey','Afrika',7,'francouzština, hauština','CFA frank (XOF)',17.6,8.1],
      ['ng','566','Nigérie','Abuja','Afrika',4,'angličtina','naira (NGN)',9.1,8.7],
      ['ci','384','Pobřeží slonoviny','Yamoussoukro','Afrika',5,'francouzština','CFA frank (XOF)',7.5,-5.5],
      ['gq','226','Rovníková Guinea','Malabo','Afrika',2,'španělština, francouzština, portugalština','CFA frank (XAF)',1.7,10.3],
      ['rw','646','Rwanda','Kigali','Afrika',4,'rwandština, angličtina, francouzština','rwandský frank (RWF)',-1.9,29.9],
      ['sn','686','Senegal','Dakar','Afrika',5,'francouzština','CFA frank (XOF)',14.5,-14.5],
      ['sc','690','Seychely','Victoria','Afrika',0,'seychelská kreolština, angličtina, francouzština','seychelská rupie (SCR)',-4.7,55.5],
      ['sl','694','Sierra Leone','Freetown','Afrika',2,'angličtina','leone (SLE)',8.5,-11.8],
      ['so','706','Somálsko','Mogadišo','Afrika',3,'somálština, arabština','somálský šilink (SOS)',5.2,46.2],
      ['cf','140','Středoafrická republika','Bangui','Afrika',6,'francouzština, sango','CFA frank (XAF)',6.6,20.9],
      ['sd','729','Súdán','Chartúm','Afrika',7,'arabština, angličtina','súdánská libra (SDG)',12.9,30.2],
      ['st','678','Svatý Tomáš a Princův ostrov','São Tomé','Afrika',0,'portugalština','dobra (STN)',0.2,6.6],
      ['tz','834','Tanzanie','Dodoma','Afrika',8,'svahilština, angličtina','tanzanský šilink (TZS)',-6.4,34.9],
      ['tg','768','Togo','Lomé','Afrika',3,'francouzština','CFA frank (XOF)',8.6,0.8],
      ['tn','788','Tunisko','Tunis','Afrika',2,'arabština','tuniský dinár (TND)',33.9,9.5],
      ['ug','800','Uganda','Kampala','Afrika',5,'angličtina, svahilština','ugandský šilink (UGX)',1.4,32.3],
      ['zm','894','Zambie','Lusaka','Afrika',8,'angličtina','zambijská kwacha (ZMW)',-13.1,27.8],
      ['zw','716','Zimbabwe','Harare','Afrika',4,'angličtina, šonština, ndebelština aj.','zimbabwský zlatý (ZiG)',-19.0,29.2],

      // Severní Amerika (23)
      ['ag','028','Antigua a Barbuda','Saint John\'s','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',17.1,-61.8],
      ['bs','044','Bahamy','Nassau','Severní Amerika',0,'angličtina','bahamský dolar (BSD)',25.0,-77.4],
      ['bb','052','Barbados','Bridgetown','Severní Amerika',0,'angličtina','barbadoský dolar (BBD)',13.2,-59.5],
      ['bz','084','Belize','Belmopan','Severní Amerika',2,'angličtina','belizský dolar (BZD)',17.2,-88.5],
      ['dm','212','Dominika','Roseau','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',15.4,-61.4],
      ['do','214','Dominikánská republika','Santo Domingo','Severní Amerika',1,'španělština','dominikánské peso (DOP)',18.7,-70.2],
      ['gd','308','Grenada','Saint George\'s','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',12.1,-61.7],
      ['gt','320','Guatemala','Ciudad de Guatemala','Severní Amerika',4,'španělština','quetzal (GTQ)',15.8,-90.2],
      ['ht','332','Haiti','Port-au-Prince','Severní Amerika',1,'francouzština, haitská kreolština','gourde (HTG)',19.0,-72.3],
      ['hn','340','Honduras','Tegucigalpa','Severní Amerika',3,'španělština','lempira (HNL)',15.2,-86.2],
      ['jm','388','Jamajka','Kingston','Severní Amerika',0,'angličtina','jamajský dolar (JMD)',18.1,-77.3],
      ['ca','124','Kanada','Ottawa','Severní Amerika',1,'angličtina, francouzština','kanadský dolar (CAD)',56.1,-106.3],
      ['cr','188','Kostarika','San José','Severní Amerika',2,'španělština','kostarický colón (CRC)',9.7,-83.8],
      ['cu','192','Kuba','Havana','Severní Amerika',0,'španělština','kubánské peso (CUP)',21.5,-77.8],
      ['mx','484','Mexiko','Ciudad de México','Severní Amerika',3,'španělština','mexické peso (MXN)',23.6,-102.6],
      ['ni','558','Nikaragua','Managua','Severní Amerika',2,'španělština','córdoba (NIO)',12.9,-85.2],
      ['pa','591','Panama','Panamá','Severní Amerika',2,'španělština','balboa (PAB), americký dolar (USD)',8.5,-80.8],
      ['sv','222','Salvador','San Salvador','Severní Amerika',2,'španělština','americký dolar (USD)','13.8','-88.9'],
      ['us','840','Spojené státy americké','Washington, D.C.','Severní Amerika',2,'angličtina','americký dolar (USD)',39.8,-98.6],
      ['lc','662','Svatá Lucie','Castries','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',13.9,-61.0],
      ['kn','659','Svatý Kryštof a Nevis','Basseterre','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',17.4,-62.8],
      ['vc','670','Svatý Vincenc a Grenadiny','Kingstown','Severní Amerika',0,'angličtina','východokaribský dolar (XCD)',13.3,-61.2],
      ['tt','780','Trinidad a Tobago','Port of Spain','Severní Amerika',0,'angličtina','trinidadský dolar (TTD)',10.7,-61.2],

      // Jižní Amerika (12)
      ['ar','032','Argentina','Buenos Aires','Jižní Amerika',5,'španělština','argentinské peso (ARS)',-38.4,-63.6],
      ['bo','068','Bolívie','Sucre / La Paz','Jižní Amerika',5,'španělština, kečuánština, ajmarština aj.','boliviano (BOB)',-16.3,-63.6],
      ['br','076','Brazílie','Brasília','Jižní Amerika',10,'portugalština','brazilský real (BRL)',-14.2,-51.9],
      ['cl','152','Chile','Santiago de Chile','Jižní Amerika',3,'španělština','chilské peso (CLP)',-35.7,-71.5],
      ['ec','218','Ekvádor','Quito','Jižní Amerika',2,'španělština','americký dolar (USD)',-1.8,-78.2],
      ['gy','328','Guyana','Georgetown','Jižní Amerika',3,'angličtina','guyanský dolar (GYD)',4.9,-58.9],
      ['co','170','Kolumbie','Bogotá','Jižní Amerika',5,'španělština','kolumbijské peso (COP)',4.6,-74.3],
      ['py','600','Paraguay','Asunción','Jižní Amerika',3,'španělština, guaraní','guaraní (PYG)',-23.4,-58.4],
      ['pe','604','Peru','Lima','Jižní Amerika',5,'španělština, kečuánština, ajmarština','sol (PEN)',-9.2,-75.0],
      ['sr','740','Surinam','Paramaribo','Jižní Amerika',3,'nizozemština','surinamský dolar (SRD)',3.9,-56.0],
      ['uy','858','Uruguay','Montevideo','Jižní Amerika',2,'španělština','uruguayské peso (UYU)',-32.5,-55.8],
      ['ve','862','Venezuela','Caracas','Jižní Amerika',3,'španělština','venezuelský bolívar (VES)',6.4,-66.6]
    ];

    var COUNTRIES = RAW_COUNTRIES.map((r) => ({
      deck: 'flags',
      id: r[0],
      code: r[0],
      num: r[1],
      name: r[2],
      capital: r[3],
      secondary: r[3],
      continent: r[4],
      category: r[4],
      neighbors: r[5],
      languages: r[6],
      currency: r[7],
      rows: [r[2], r[3], r[4], String(r[5]), r[6], r[7]],
      lat: Number(r[8]),
      lon: Number(r[9])
    }));

    /* =========================================================================
       2B. BALÍČEK 2: ČESKO NA KARTÁCH (73 měst, hradů, zámků, hor a unikátů ČR)
       Formát: [id, name, kraj, zeme, rekaPohori, stat, tajnyFakt([[odpoved|napoveda]]), lat, lon, wikiCs, artType, photoWikiCs?]
       ========================================================================= */
    var RAW_CZECHIA = [
      // Hlavní město Praha (5)
      ['cz-praha','Praha','Hlavní město Praha','Čechy','Vltava','1 385 000 obyv.','Staroměstský orloj pochází z roku [[1410|rok]]',50.0755,14.4378,'Praha','city','Staroměstské_náměstí'],
      ['cz-prazsky-hrad','Pražský hrad','Hlavní město Praha','Čechy','Vltava','255 m n. m.','Hradní komplex má rozlohu téměř [[70 000|kolik?]] m²',50.0911,14.4016,'Pražský_hrad','castle'],
      ['cz-vysehrad','Vyšehrad','Hlavní město Praha','Čechy','Vltava','228 m n. m.','V 11. stol. tu sídlil 1. český král [[Vratislav II.|jméno krále]]',50.0644,14.4179,'Vyšehrad','castle'],
      ['cz-petrin','Petřínská rozhledna','Hlavní město Praha','Čechy','Vltava (Petřín)','327 m n. m.','Na vrchol rozhledny vede přesně [[299|počet]] schodů',50.0835,14.3951,'Petřínská_rozhledna','monument'],
      ['cz-karluv-most','Karlův most','Hlavní město Praha','Čechy','Vltava','189 m n. m.','Karel IV. založil most v roce [[1357|rok]]',50.0865,14.4114,'Karlův_most','monument'],

      // Středočeský kraj (6)
      ['cz-karlstejn','Hrad Karlštejn','Středočeský kraj','Čechy','Berounka (Český kras)','316 m n. m.','78 m hluboká studna nemá vlastní [[pramen|co jí chybí?]]',49.9395,14.1881,'Karlštejn','castle'],
      ['cz-kutna-hora','Kutná Hora','Středočeský kraj','Čechy','Vrchlice','21 500 obyv.','Od r. 1300 se tu razily slavné [[pražské groše|jaké mince?]]',49.9484,15.2682,'Kutná_Hora','city','Chrám_svaté_Barbory'],
      ['cz-krivoklat','Hrad Křivoklát','Středočeský kraj','Čechy','Berounka (Křivoklátsko)','290 m n. m.','V hradním vězení seděl alchymista [[Edward Kelley|jméno]]',50.0378,13.8722,'Křivoklát','castle'],
      ['cz-konopiste','Zámek Konopiště','Středočeský kraj','Čechy','Benešovská pahorkatina','375 m n. m.','F. Ferdinand tu nasbíral přes [[270 000|počet]] trofejí',49.7796,14.6565,'Konopiště','chateau'],
      ['cz-kokorin','Hrad Kokořín','Středočeský kraj','Čechy','Kokořínsko','335 m n. m.','Hlavní válcová věž hradu měří [[38|kolik?]] metrů',50.4404,14.5766,'Kokořín_(hrad)','castle'],
      ['cz-blanik','Velký Blaník','Středočeský kraj','Čechy','Vlašimská pahorkatina','638 m n. m.','Zdejší rozhledna má tvar [[husitské hlásky|čeho?]]',49.6419,14.8725,'Velký_Blaník','mountain'],

      // Jihočeský kraj (6)
      ['cz-ceske-budejovice','České Budějovice','Jihočeský kraj','Čechy','Vltava a Malše','97 000 obyv.','Každá strana náměstí měří přesně [[133|kolik?]] metrů',48.9745,14.4743,'České_Budějovice','city','Samsonova_kašna'],
      ['cz-cesky-krumlov','Český Krumlov','Jihočeský kraj','Čechy','Vltava','12 900 obyv.','V zámeckém příkopu žijí od 16. stol. [[medvědi|jaké šelmy?]]',48.8127,14.3175,'Český_Krumlov','chateau','Český_Krumlov_(hrad_a_zámek)'],
      ['cz-hluboka','Zámek Hluboká','Jihočeský kraj','Čechy','Vltava','412 m n. m.','Zámek má 11 věží a celkem [[140|počet]] pokojů',49.0512,14.4416,'Hluboká_(zámek)','chateau'],
      ['cz-tabor','Tábor','Jihočeský kraj','Čechy','Lužnice','34 300 obyv.','Pod městem vede labyrint sklepů v [[3|počet]] patrech',49.4144,14.6578,'Tábor','city','Kotnov'],
      ['cz-plechy','Plechý','Jihočeský kraj','Čechy','Šumava','1 378 m n. m.','Nad ledovcovým jezerem stojí [[37|kolik?]] m památník',48.7717,13.8581,'Plechý','mountain'],
      ['cz-lipno','Vodní nádrž Lipno','Jihočeský kraj','Čechy','Vltava (Šumava)','726 m n. m.','Největší přehrada ČR je dlouhá [[42|kolik?]] km',48.665,14.135,'Vodní_nádrž_Lipno','nature'],

      // Plzeňský kraj (5)
      ['cz-plzen','Plzeň','Plzeňský kraj','Čechy','Berounka (soutok 4 řek)','185 000 obyv.','Nejvyšší kostelní věž v ČR tu měří [[102,3|kolik?]] m',49.7384,13.3736,'Plzeň','city','Katedrála_svatého_Bartoloměje'],
      ['cz-rabi','Hrad Rabí','Plzeňský kraj','Čechy','Otava (Pošumaví)','540 m n. m.','Roku 1421 tu o druhé oko přišel [[Jan Žižka|vojevůdce]]',49.2797,13.6177,'Rabí_(hrad)','castle'],
      ['cz-kasperk','Hrad Kašperk','Plzeňský kraj','Čechy','Šumava','886 m n. m.','Tento královský hrad střežil [[Zlatou stezku|obchodní cestu]]',49.1661,13.5646,'Kašperk','castle'],
      ['cz-cerne-jezero','Černé jezero','Plzeňský kraj','Čechy','Šumava','1 008 m n. m.','Největší ledovcové jezero ČR má hloubku [[40|kolik?]] m',49.1797,13.1825,'Černé_jezero','nature'],
      ['cz-domazlice','Domažlice','Plzeňský kraj','Čechy','Zubřina (Český les)','11 100 obyv.','Šikmá válcová věž se naklání o [[59|kolik?]] cm',49.4406,12.9298,'Domažlice','city','Domažlice_(hrad)'],

      // Karlovarský kraj (5)
      ['cz-karlovy-vary','Karlovy Vary','Karlovarský kraj','Čechy','Ohře a Teplá','49 300 obyv.','Gejzír Vřídlo tryská vodu teplou [[73|kolik?]] °C',50.2327,12.8712,'Karlovy_Vary','spa','Mlýnská_kolonáda'],
      ['cz-marianske-lazne','Mariánské Lázně','Karlovarský kraj','Čechy','Slavkovský les','14 200 obyv.','Zpívající fontána má celkem [[250|počet]] trysek',49.9646,12.7012,'Mariánské_Lázně','spa'],
      ['cz-loket','Hrad Loket','Karlovarský kraj','Čechy','Ohře','428 m n. m.','Na hradě leží 107kg [[meteorit|vesmírný objekt]]',50.1869,12.7544,'Loket_(hrad)','castle'],
      ['cz-klinovec','Klínovec','Karlovarský kraj','Čechy','Krušné hory','1 244 m n. m.','Kamenná rozhledna tu stojí od roku [[1884|rok]]',50.3964,12.9678,'Klínovec','mountain'],
      ['cz-cheb','Cheb','Karlovarský kraj','Čechy','Ohře','32 800 obyv.','Roku 1634 tu byl zavražděn [[Albrecht z Valdštejna|vojevůdce]]',50.0796,12.3739,'Cheb','city','Špalíček_(Cheb)'],

      // Ústecký kraj (5)
      ['cz-usti-nad-labem','Ústí nad Labem','Ústecký kraj','Čechy','Labe a Bílina','91 300 obyv.','Hrad Střekov inspiroval skladatele [[Richarda Wagnera|jméno]]',50.6607,14.0323,'Ústí_nad_Labem','city','Střekov_(hrad)'],
      ['cz-pravcicka-brana','Pravčická brána','Ústecký kraj','Čechy','České Švýcarsko','447 m n. m.','Rozpětí této skalní brány činí [[26,5|kolik?]] metru',50.8836,14.2814,'Pravčická_brána','nature'],
      ['cz-rip','Hora Říp','Ústecký kraj','Čechy','Dolnooharská tabule','461 m n. m.','Čedičová hora je silně [[magnetická|vlastnost]] a mate kompasy',50.3865,14.2896,'Říp','mountain'],
      ['cz-milesovka','Milešovka','Ústecký kraj','Čechy','České středohoří','837 m n. m.','Bez větru tu bývá průměrně jen [[8|počet]] dní v roce',50.555,13.9314,'Milešovka','mountain'],
      ['cz-terezin','Terezín','Ústecký kraj','Čechy','Ohře','2 850 obyv.','Josef II. pevnost pojmenoval po [[Marii Terezii|po kom?]]',50.5112,14.1503,'Terezín','monument','Malá_pevnost_Terezín'],

      // Liberecký kraj (5)
      ['cz-liberec','Liberec','Liberecký kraj','Čechy','Lužická Nisa (Jizerské hory)','107 900 obyv.','Nejstarší zoo v ČR tu vznikla roku [[1919|rok]]',50.7663,15.0543,'Liberec','city','Liberecká_radnice'],
      ['cz-jested','Ještěd','Liberecký kraj','Čechy','Ještědsko-kozákovský hřbet','1 012 m n. m.','Architekt K. Hubáček získal světovou [[Perretovu cenu|ocenění]]',50.7327,14.9847,'Ještěd_(hotel_a_vysílač)','mountain'],
      ['cz-trosky','Hrad Trosky','Liberecký kraj','Čechy','Český ráj','511 m n. m.','Vyšší ze dvou věží (57 m) se jmenuje [[Panna|název věže]]',50.5162,15.231,'Trosky','castle'],
      ['cz-bezdez','Hrad Bezděz','Liberecký kraj','Čechy','Ralská pahorkatina','606 m n. m.','Jako chlapec tu byl vězněn král [[Václav II.|jméno krále]]',50.539,14.7202,'Bezděz_(hrad)','castle'],
      ['cz-sychrov','Zámek Sychrov','Liberecký kraj','Čechy','Mohelka (Český ráj)','380 m n. m.','Na zámecké varhany tu hrával [[Antonín Dvořák|skladatel]]',50.6263,15.0888,'Sychrov_(zámek)','chateau'],

      // Královéhradecký kraj (5)
      ['cz-hradec-kralove','Hradec Králové','Královéhradecký kraj','Čechy','Labe a Orlice','93 900 obyv.','V Bílé věži visí [[3. největší|pořadí v ČR]] zvon Augustin',50.2104,15.8252,'Hradec_Králové','city','Bílá_věž_(Hradec_Králové)'],
      ['cz-snezka','Sněžka','Královéhradecký kraj','Čechy','Krkonoše','1 603 m n. m.','Na vrcholu stojí nejvýše položená [[poštovna|jaká budova?]] v ČR',50.736,15.7397,'Sněžka','mountain'],
      ['cz-adrspach','Adršpašsko-teplické skály','Královéhradecký kraj','Čechy','Broumovská vrchovina','786 m n. m.','Nejvyšší skalní věž Milenci měří přes [[81|kolik?]] metrů',50.6114,16.1225,'Adršpašsko-teplické_skály','nature'],
      ['cz-kuks','Hospital Kuks','Královéhradecký kraj','Čechy','Labe','280 m n. m.','Sochy Ctností a Neřestí vytvořil [[Matyáš B. Braun|sochař]]',50.3976,15.8891,'Hospital_Kuks','monument'],
      ['cz-kost','Hrad Kost','Královéhradecký kraj','Čechy','Český ráj','310 m n. m.','Bílá věž hradu má netypický [[lichoběžníkový|jaký tvar?]] půdorys',50.4903,15.1351,'Kost_(hrad)','castle'],

      // Pardubický kraj (5)
      ['cz-pardubice','Pardubice','Pardubický kraj','Čechy','Labe a Chrudimka','92 300 obyv.','Velká pardubická se běží už od roku [[1874|rok]]',50.0343,15.7812,'Pardubice','city','Zelená_brána'],
      ['cz-litomysl','Litomyšl','Pardubický kraj','Čechy','Loučná','10 400 obyv.','Zámek zdobí přes 8 000 sgrafitových [[psaníček|jaký vzor?]]',49.8689,16.313,'Litomyšl','chateau','Litomyšl_(zámek)'],
      ['cz-kuneticka-hora','Kunětická hora','Pardubický kraj','Čechy','Labe (Východolabská tabule)','307 m n. m.','Podle pověsti hora ukrývá poklad a [[spící vojsko|co dalšího?]]',50.0801,15.8126,'Kunětická_hora','castle'],
      ['cz-kralicky-sneznik','Králický Sněžník','Pardubický kraj','Čechy a Morava','Králický Sněžník','1 423 m n. m.','Stékají se tu úmoří Černého, Baltského a [[Severního|jakého?]] moře',50.2075,16.8475,'Králický_Sněžník_(hora)','mountain','Králický_Sněžník_(pohoří)'],
      ['cz-kladruby','Národní hřebčín Kladruby','Pardubický kraj','Čechy','Labe','208 m n. m.','Hřebčín založil císař Rudolf II. roku [[1579|rok]]',50.0568,15.4852,'Národní_hřebčín_Kladruby_nad_Labem','monument'],

      // Kraj Vysočina (5)
      ['cz-jihlava','Jihlava','Kraj Vysočina','Morava a Čechy','Jihlava','53 900 obyv.','Zdejší podzemí (2. největší v ČR) měří [[25|kolik?]] km',49.3961,15.5912,'Jihlava','city','Brána_Matky_Boží'],
      ['cz-telc','Telč','Kraj Vysočina','Morava','Moravská Dyje','5 200 obyv.','Historické jádro ze tří stran obklopují [[rybníky|vodní plochy]]',49.1842,15.4528,'Telč','city','Telč-Vnitřní_Město'],
      ['cz-zelena-hora','Zelená hora','Kraj Vysočina','Morava','Žďárské vrchy','608 m n. m.','Santini postavil kostel ve tvaru [[pěticípé hvězdy|jaký tvar?]]',49.5801,15.9417,'Poutní_kostel_svatého_Jana_Nepomuckého','monument'],
      ['cz-trebic','Třebíč','Kraj Vysočina','Morava','Jihlava','34 700 obyv.','Jediná židovská čtvrť v UNESCO mimo [[Izrael|který stát?]]',49.2149,15.8817,'Třebíč','city','Bazilika_svatého_Prokopa'],
      ['cz-lipnice','Hrad Lipnice','Kraj Vysočina','Čechy','Posázaví','611 m n. m.','Jaroslav Hašek tu diktoval román o [[Švejkovi|hlavní hrdina]]',49.6134,15.4136,'Lipnice_(hrad)','castle'],

      // Jihomoravský kraj (6)
      ['cz-brno','Brno','Jihomoravský kraj','Morava','Svratka a Svitava','400 500 obyv.','Katedrála na Petrově zvoní poledne už v [[11|kolik?]] hodin',49.1951,16.6068,'Brno','city','Katedrála_svatého_Petra_a_Pavla'],
      ['cz-lednice','Zámek Lednice','Jihomoravský kraj','Morava','Dyje','173 m n. m.','Zámecký minaret na dubových pilotech měří [[60|kolik?]] m',48.8017,16.8058,'Lednice_(zámek)','chateau'],
      ['cz-macocha','Propast Macocha','Jihomoravský kraj','Morava','Moravský kras (Punkva)','489 m n. m.','Hloubka propasti k hladině jezírka je [[138,5|kolik?]] m',49.3733,16.7297,'Macocha','nature'],
      ['cz-palava','Pálava (Děvín)','Jihomoravský kraj','Morava','Pavlovské vrchy (Dyje)','550 m n. m.','Nedaleko našli 29 000 let starou [[Věstonickou venuši|sošku]]',48.8694,16.6497,'Pavlovské_vrchy','mountain'],
      ['cz-mikulov','Mikulov','Jihomoravský kraj','Morava','Pavlovské vrchy','7 600 obyv.','Obří zámecký sud z r. 1643 pojme [[101 000|kolik?]] litrů vína',48.8056,16.6378,'Mikulov','city','Mikulov_(zámek)'],
      ['cz-znojmo','Znojmo','Jihomoravský kraj','Morava','Dyje (NP Podyjí)','34 100 obyv.','V rotundě sv. Kateřiny jsou fresky [[Přemyslovců|kterého rodu?]]',48.8555,16.0488,'Znojmo','city','Rotunda_svaté_Kateřiny'],

      // Olomoucký kraj (5)
      ['cz-olomouc','Olomouc','Olomoucký kraj','Morava','Morava','102 200 obyv.','Barokní Sloup Nejsvětější Trojice měří [[35|kolik?]] metrů',49.5938,17.2509,'Olomouc','city','Sloup_Nejsvětější_Trojice_(Olomouc)'],
      ['cz-praded','Praděd','Olomoucký kraj','Morava a Slezsko','Hrubý Jeseník','1 491 m n. m.','Špička vysílače je nejvyšší bod ČR: [[1 638|kolik?]] m n. m.',50.083,17.231,'Praděd','mountain'],
      ['cz-bouzov','Hrad Bouzov','Olomoucký kraj','Morava','Zábřežská vrchovina','420 m n. m.','300 let hrad vlastnil Řád [[německých rytířů|který řád?]]',49.7048,16.8894,'Bouzov_(hrad)','castle'],
      ['cz-dlouhe-strane','Dlouhé stráně','Olomoucký kraj','Morava','Hrubý Jeseník','1 350 m n. m.','Vodní spád elektrárny (rekord ČR) je [[510|kolik?]] metrů',50.0714,17.1536,'Přečerpávací_vodní_elektrárna_Dlouhé_stráně','monument'],
      ['cz-helfstyn','Hrad Helfštýn','Olomoucký kraj','Morava','Bečva (Moravská brána)','396 m n. m.','Každý srpen tu probíhá setkání [[kovářů|jaké řemeslo?]] (Hefaiston)',49.5186,17.6286,'Helfštýn','castle'],

      // Zlínský kraj (5)
      ['cz-zlin','Zlín','Zlínský kraj','Morava','Dřevnice','74 200 obyv.','J. A. Baťa měl pojízdnou kancelář ve [[výtahu|kde?]]',49.2265,17.6707,'Zlín','city','Baťův_mrakodrap'],
      ['cz-kromeriz','Kroměříž','Zlínský kraj','Morava','Morava','28 100 obyv.','V zámecké obrazárně visí slavný obraz od [[Tiziana|malíř]]',49.2979,17.3931,'Kroměříž','chateau','Arcibiskupský_zámek_Kroměříž'],
      ['cz-radhost','Radhošť','Zlínský kraj','Morava','Moravskoslezské Beskydy','1 129 m n. m.','Socha boha Radegasta drží v ruce [[roh hojnosti|jaký předmět?]]',49.4919,18.2225,'Radhošť','mountain'],
      ['cz-buchlov','Hrad Buchlov','Zlínský kraj','Morava','Chřiby','509 m n. m.','Na nádvoří roste [[lípa|druh stromu]] zasazená kořeny vzhůru',49.1074,17.311,'Buchlov','castle'],
      ['cz-luhacovice','Luhačovice','Zlínský kraj','Morava','Bílé Karpaty','5 100 obyv.','Pramen Vincentka je zbytkem třetihorního [[moře|čeho?]]',49.0998,17.7575,'Luhačovice','spa','Jurkovičův_dům'],

      // Moravskoslezský kraj (5)
      ['cz-ostrava','Ostrava','Moravskoslezský kraj','Morava a Slezsko','Ostravice a Odra','284 800 obyv.','Rozhledna Bolt Tower stojí na bývalé [[vysoké peci|průmysl. stavbě]]',49.8209,18.2625,'Ostrava','city','Dolní_oblast_Vítkovice'],
      ['cz-lysa-hora','Lysá hora','Moravskoslezský kraj','Slezsko','Moravskoslezské Beskydy','1 323 m n. m.','Ročně tu spadne rekordních [[1 500|kolik?]] mm srážek',49.5461,18.4475,'Lysá_hora_(Moravskoslezské_Beskydy)','mountain'],
      ['cz-stramberk','Štramberk','Moravskoslezský kraj','Morava','Podbeskydská pahorkatina','3 500 obyv.','V jeskyni Šipka našli čelist [[neandrtálce|pravěkého člověka]]',49.5919,18.1172,'Štramberk','city','Štramberská_Trúba'],
      ['cz-opava','Opava','Moravskoslezský kraj','Slezsko','Opava','55 600 obyv.','Slezské muzeum z r. [[1814|rok]] je nejstarší v ČR',49.9387,17.9026,'Opava','city','Věž_Hláska_(Opava)'],
      ['cz-karlova-studanka','Karlova Studánka','Moravskoslezský kraj','Slezsko','Bílá Opava (Jeseníky)','780 m n. m.','Zdejší čistý vzduch se přirovnává k [[alpským ledovcům|k čemu?]]',50.0728,17.3069,'Karlova_Studánka','spa'],
      ['cz-tancici-dum','Tančící dům','Hlavní město Praha','Čechy','Vltava','192 m n. m.','Navrhli jej architekti Vlado Milunić a světoznámý [[Frank Gehry|kanadsko-americký architekt]]',50.0755,14.4141,'Tančící_dům','monument'],
      ['cz-cesky-sternberk','Hrad Český Šternberk','Středočeský kraj','Čechy','Sázava','355 m n. m.','V erbu zakladatelů, kteří stavbu vlastní od roku 1241, září zlatá [[hvězda|nebeské těleso]]',49.8087,14.9264,'Český_Šternberk_(hrad)','castle'],
      ['cz-orlik','Zámek Orlík','Jihočeský kraj','Čechy','Vltava','360 m n. m.','Dříve stál na 60metrové skále, po napuštění [[přehrady|vodní dílo]] se ocitl u hladiny',49.5128,14.1697,'Orlík_(zámek)','chateau'],
      ['cz-svihov','Vodní hrad Švihov','Plzeňský kraj','Čechy','Úhlava','378 m n. m.','Natáčela se zde legendární vánoční pohádka [[Tři oříšky pro Popelku|slavná pohádka]]',49.4789,13.2856,'Švihov_(hrad)','castle'],
      ['cz-klatovy','Klatovy','Plzeňský kraj','Čechy','Úhlava (Pošumaví)','22 800 obyv.','Pod jezuitským kostelem uchovávají slavné mumie v barokních [[katakombách|podzemní prostory]]',49.3955,13.2951,'Klatovy','city','Černá_věž_(Klatovy)'],
      ['cz-frantiskovy-lazne','Františkovy Lázně','Karlovarský kraj','Čechy','Chebská pánev (Ohře)','5 600 obyv.','Symbol města z roku 1924 tvoří bronzová soška malého chlapce s [[rybou|vodní živočich]]',50.1204,12.3519,'Františkovy_Lázně','spa'],
      ['cz-becov','Hrad a zámek Bečov nad Teplou','Karlovarský kraj','Čechy','Teplá (Slavkovský les)','530 m n. m.','V roce 1985 pod podlahou kaple objevili vzácný [[Relikviář svatého Maura|cenný poklad]]',50.0853,12.839,'Bečov_nad_Teplou_(zámek)','castle'],
      ['cz-strekov','Hrad Střekov','Ústecký kraj','Čechy','Labe (České středohoří)','250 m n. m.','Romantická zřícenina na čedičové skále inspirovala skladatele [[Richarda Wagnera|německý skladatel]] k opeře Tannhäuser',50.6386,14.051,'Střekov_(hrad)','castle'],
      ['cz-tiske-steny','Tiské stěny','Ústecký kraj','Čechy','Labské pískovce','613 m n. m.','V pískovcovém labyrintu se natáčely zimní scény filmu [[Letopisy Narnie|fantasy film]]',50.7897,14.0279,'Tiské_stěny','nature'],
      ['cz-mumlavsky-vodopad','Mumlavský vodopád','Liberecký kraj','Čechy','Mumlava (Krkonoše)','755 m n. m.','V žulovém korytě pod kaskádou vznikají obří prohlubně zvané [[čertova oka|lidový název]]',50.7709,15.4543,'Mumlavský_vodopád','nature'],
      ['cz-machovo-jezero','Máchovo jezero','Liberecký kraj','Čechy','Ralská pahorkatina','266 m n. m.','Ve skutečnosti jde o největší severočeský rybník založený v roce 1366 [[Karlem IV.|český panovník]]',50.5835,14.6512,'Máchovo_jezero','nature'],
      ['cz-prachovske-skaly','Prachovské skály','Královéhradecký kraj','Čechy','Český ráj','460 m n. m.','Pískovcové věže tu dosahují výšky až [[40|kolik?]] metrů a patří k nejstarším rezervacím u nás',50.4677,15.2858,'Prachovské_skály','nature'],
      ['cz-ratiborice','Zámek Ratibořice','Královéhradecký kraj','Čechy','Úpa (Babiččino údolí)','280 m n. m.','Zdejší krajinu a kněžnu Zaháňskou proslavila spisovatelka [[Božena Němcová|česká autorka]]',50.415,16.0558,'Ratibořice_(zámek)','chateau'],
      ['cz-svojanov','Hrad Svojanov','Pardubický kraj','Čechy','Křetínka (Svitavská pahorkatina)','515 m n. m.','V polovině 13. století jej nechal vybudovat král [[Přemysl Otakar II.|český král]]',49.6277,16.409,'Svojanov_(hrad)','castle'],
      ['cz-pelhrimov','Pelhřimov','Kraj Vysočina','Čechy','Bělá (Křemešnická vrchovina)','16 400 obyv.','Každoročně hostí festival a jedinečné [[Muzeum rekordů a kuriozit|unikátní muzeum]]',49.4313,15.2233,'Pelhřimov','city','Masarykovo_náměstí_(Pelhřimov)'],
      ['cz-rostejn','Hrad Roštejn','Kraj Vysočina','Morava','Javořická vrchovina','677 m n. m.','Jeho štíhlá sedmiboká věž měří [[45|kolik?]] metrů a vyčnívá nad hluboké lesy',49.2531,15.4256,'Roštejn','castle'],
      ['cz-pernstejn','Hrad Pernštejn','Jihomoravský kraj','Morava','Nedvědička (Hornosvratecká vrchovina)','425 m n. m.','Za celou svou téměř osmisetletou historii nebyl nikdy [[dobyt|vojenský osud]]',49.4508,16.3183,'Pernštejn_(hrad)','castle'],
      ['cz-velke-losiny','Zámek Velké Losiny','Olomoucký kraj','Morava','Desná (Jeseníky)','405 m n. m.','V obci dodnes funguje od roku 1596 unikátní [[ruční papírna|tradiční manufaktura]]',50.027,17.0372,'Velké_Losiny_(zámek)','chateau'],
      ['cz-velehrad','Velehrad','Zlínský kraj','Morava','Salaška (Chřiby)','220 m n. m.','Patří k nejvýznamnějším poutním místům spojeným se slovanskými věrozvěsty [[Cyrilem a Metodějem|dva světci]]',49.1056,17.3941,'Velehrad','monument','Bazilika_Nanebevzetí_Panny_Marie_a_svatého_Cyrila_a_Metoděje'],
      ['cz-hradec-nad-moravici','Zámek Hradec nad Moravicí','Moravskoslezský kraj','Slezsko','Moravice (Nízký Jeseník)','325 m n. m.','Často tu pobýval a skládal hudbu slavný skladatel [[Ludwig van Beethoven|německý skladatel]]',49.8648,17.8744,'Hradec_nad_Moravicí_(zámek)','chateau']
    ];

    /* =========================================================================
       2C. BALÍČEK 3: PAMÁTKY A DIVY SVĚTA (72 karet)
       Formát: [id, name, country, cityArea, continent, period, artStyle, lat, lon, countryNum, wikiEn, wikiCs, artType]
       ========================================================================= */
    var RAW_LANDMARKS = [
      // Evropa (22)
      ['lm-eiffel','Eiffelova věž','Francie','Paříž','Evropa','Novověk (1889)','Industriální architektura',48.8584,2.2945,'250','Eiffel_Tower','Eiffelova_věž','tower'],
      ['lm-colosseum','Koloseum','Itálie','Řím','Evropa','Starověk (80 n. l.)','Antika (římský sloh)',41.8902,12.4922,'380','Colosseum','Koloseum','ruins'],
      ['lm-sagrada','Sagrada Família','Španělsko','Barcelona','Evropa','Novověk (od 1882)','Katalánský modernismus (secese)',41.4036,2.1744,'724','Sagrada_Família','Sagrada_Família','church'],
      ['lm-parthenon','Akropole a Parthenón','Řecko','Athény','Evropa','Starověk (5. stol. př. n. l.)','Antika (řecký – dórský sloh)',37.9715,23.7257,'300','Parthenon','Parthenón','temple'],
      ['lm-bigben','Big Ben (Elizabeth Tower)','Spojené království','Londýn','Evropa','Novověk (1859)','Novogotika',51.5007,-0.1246,'826','Big_Ben','Big_Ben','tower'],
      ['lm-stonehenge','Stonehenge','Spojené království','Wiltshire','Evropa','Pravěk (cca 2500 př. n. l.)','Pravěká (megalitická) kultura',51.1789,-1.8262,'826','Stonehenge','Stonehenge','ruins'],
      ['lm-pisa','Šikmá věž v Pise','Itálie','Pisa','Evropa','Středověk (1173–1372)','Románský sloh',43.723,10.3966,'380','Leaning_Tower_of_Pisa','Šikmá_věž_v_Pise','tower'],
      ['lm-neuschwanstein','Zámek Neuschwanstein','Německo','Bavorsko','Evropa','Novověk (1886)','Historismus (novorománský)',47.5576,10.7498,'276','Neuschwanstein_Castle','Neuschwanstein','palace'],
      ['lm-brandenburg','Braniborská brána','Německo','Berlín','Evropa','Novověk (1791)','Klasicismus',52.5163,13.3777,'276','Brandenburg_Gate','Braniborská_brána','temple'],
      ['lm-alhambra','Alhambra','Španělsko','Granada','Evropa','Středověk (13.–14. stol.)','Maurský (islámský) sloh',37.1761,-3.5881,'724','Alhambra','Alhambra','palace'],
      ['lm-montstmichel','Mont-Saint-Michel','Francie','Normandie','Evropa','Středověk (od 8. stol.)','Románský sloh a gotika',48.6361,-1.5115,'250','Mont-Saint-Michel','Mont-Saint-Michel','church'],
      ['lm-versailles','Zámek Versailles','Francie','Versailles','Evropa','Novověk (17. stol.)','Francouzský barokní klasicismus',48.8049,2.1204,'250','Palace_of_Versailles','Zámek_Versailles','palace'],
      ['lm-stpeter','Bazilika sv. Petra','Vatikán','Vatikán','Evropa','Novověk (1506–1626)','Renesance a baroko',41.9022,12.4539,'380','St._Peter\'s_Basilica','Bazilika_svatého_Petra','church'],
      ['lm-towerbridge','Tower Bridge','Spojené království','Londýn','Evropa','Novověk (1894)','Viktoriánská novogotika',51.5055,-0.0754,'826','Tower_Bridge','Tower_Bridge','bridge'],
      ['lm-hagiasophia','Hagia Sofia','Turecko','Istanbul','Evropa / Asie','Raný středověk (537)','Byzantský sloh',41.0086,28.9802,'792','Hagia_Sophia','Hagia_Sofia','church'],
      ['lm-stbasil','Chrám Vasila Blaženého','Rusko','Moskva','Evropa / Asie','Novověk (1561)','Staroruský sloh (stanový)',55.7525,37.6231,'643','Saint_Basil\'s_Cathedral','Chrám_Vasila_Blaženého','church'],
      ['lm-budapestparl','Budova parlamentu','Maďarsko','Budapešť','Evropa','Novověk (1904)','Novogotika (historismus)',47.5071,19.0457,'348','Hungarian_Parliament_Building','Országház','palace'],
      ['lm-atomium','Atomium','Belgie','Brusel','Evropa','Moderní doba (1958)','Modernismus (bruselský styl)',50.8949,4.3415,'056','Atomium','Atomium','tower'],
      ['lm-spis','Spišský hrad','Slovensko','Spiš','Evropa','Středověk (12. stol.)','Románský sloh a gotika',48.9994,20.7675,'703','Spiš_Castle','Spišský_hrad','palace'],
      ['lm-schonbrunn','Zámek Schönbrunn','Rakousko','Vídeň','Evropa','Novověk (17.–18. stol.)','Baroko a rokoko',48.1845,16.3122,'040','Schönbrunn_Palace','Schönbrunn','palace'],
      ['lm-matterhorn','Matterhorn','Švýcarsko / Itálie','Valais (Alpy)','Evropa','Přírodní původ','Přírodní div (bez slohu)',45.9763,7.6586,'756','Matterhorn','Matterhorn','natural'],
      ['lm-geiranger','Geirangerfjord','Norsko','Møre og Romsdal','Evropa','Přírodní původ','Přírodní div (bez slohu)',62.1008,7.2059,'578','Geirangerfjord','Geirangerfjord','natural'],

      // Asie (18)
      ['lm-greatwall','Velká čínská zeď','Čína','Severní Čína','Asie','Starověk – novověk','Tradiční čínská architektura',40.4319,116.5704,'156','Great_Wall_of_China','Velká_čínská_zeď','wall'],
      ['lm-tajmahal','Tádž Mahal','Indie','Ágra','Asie','Novověk (1632–1653)','Mughalský (islámský) sloh',27.1751,78.0421,'356','Taj_Mahal','Tádž_Mahal','palace'],
      ['lm-petra','Skalní město Petra','Jordánsko','Ma\'án','Asie','Starověk (cca 300 př. n. l.)','Nabatejský a helénistický sloh',30.3285,35.4444,'400','Petra','Petra_(Jordánsko)','ruins'],
      ['lm-angkor','Angkor Vat','Kambodža','Siem Reap','Asie','Středověk (12. stol.)','Khmerský (klasický) sloh',13.4125,103.867,'116','Angkor_Wat','Angkor_Vat','temple'],
      ['lm-forbiddencity','Zakázané město','Čína','Peking','Asie','Středověk (1420)','Císařská čínská architektura',39.9163,116.3972,'156','Forbidden_City','Zakázané_město','palace'],
      ['lm-terracotta','Terakotová armáda','Čína','Si-an','Asie','Starověk (210 př. n. l.)','Starověké čínské umění (Čchin)',34.3841,109.2785,'156','Terracotta_Army','Terakotová_armáda','statue'],
      ['lm-burjkhalifa','Burdž Chalífa','Spojené arabské emiráty','Dubaj','Asie','Moderní doba (2010)','Neofuturismus (high-tech)',25.1972,55.2744,'784','Burj_Khalifa','Burdž_Chalífa','tower'],
      ['lm-fuji','Hora Fudži','Japonsko','Honšú','Asie','Přírodní původ','Přírodní div (bez slohu)',35.3606,138.7274,'392','Mount_Fuji','Fudži','natural'],
      ['lm-himeji','Hrad Himedži','Japonsko','Himedži','Asie','Novověk (1609)','Tradiční japonská architektura',34.8394,134.6939,'392','Himeji_Castle','Hrad_Himedži','palace'],
      ['lm-kinkakuji','Zlatý pavilon (Kinkakudži)','Japonsko','Kjóto','Asie','Středověk (1397)','Japonský styl (Muromači)',35.0394,135.7292,'392','Kinkaku-ji','Kinkakudži','temple'],
      ['lm-petronas','Petronas Twin Towers','Malajsie','Kuala Lumpur','Asie','Moderní doba (1998)','Postmoderna (islámské motivy)',3.1579,101.7116,'458','Petronas_Towers','Petronas_Twin_Towers','tower'],
      ['lm-borobudur','Borobudur','Indonésie','Jáva','Asie','Středověk (9. stol.)','Buddhistická jávská architektura',-7.6079,110.2038,'360','Borobudur','Borobudur','temple'],
      ['lm-everest','Mount Everest','Nepál / Čína','Himálaj','Asie','Přírodní původ','Přírodní div (bez slohu)',27.9881,86.925,'524','Mount_Everest','Mount_Everest','natural'],
      ['lm-potala','Palác Potála','Čína (Tibet)','Lhasa','Asie','Novověk (17. stol.)','Tibetská buddhistická arch.',29.6555,91.1186,'156','Potala_Palace','Potála','palace'],
      ['lm-cappadocia','Kappadokie','Turecko','Střední Anatolie','Evropa / Asie','Starověk / přírodní','Raně křesťanská / přírodní',38.6431,34.8289,'792','Cappadocia','Kappadokie','natural'],
      ['lm-halong','Zátoka Ha Long','Vietnam','Quang Ninh','Asie','Přírodní původ','Přírodní div (bez slohu)',20.9101,107.1839,'704','Hạ_Long_Bay','Zátoka_Ha_Long','natural'],
      ['lm-marinabay','Marina Bay Sands','Singapur','Singapur','Asie','Moderní doba (2010)','Soudobý modernismus',1.2834,103.8607,'702','Marina_Bay_Sands','Marina_Bay_Sands','tower'],
      ['lm-pamukkale','Pamukkale','Turecko','Denizli','Evropa / Asie','Přírodní původ','Přírodní div (bez slohu)',37.9204,29.1211,'792','Pamukkale','Pamukkale','natural'],

      // Afrika (10)
      ['lm-giza','Pyramidy v Gíze','Egypt','Gíza (u Káhiry)','Afrika','Starověk (cca 2560 př. n. l.)','Starověké egyptské umění',29.9792,31.1342,'818','Great_Pyramid_of_Giza','Pyramidy_v_Gíze','pyramid'],
      ['lm-sphinx','Velká sfinga v Gíze','Egypt','Gíza','Afrika','Starověk (cca 2500 př. n. l.)','Starověké egyptské sochařství',29.9753,31.1376,'818','Great_Sphinx_of_Giza','Velká_sfinga_v_Gíze','statue'],
      ['lm-abusimbel','Chrám v Abú Simbelu','Egypt','Núbie','Afrika','Starověk (13. stol. př. n. l.)','Starověký egyptský sloh',22.3372,31.6258,'818','Abu_Simbel','Abú_Simbel','temple'],
      ['lm-victoriafalls','Viktoriiny vodopády','Zambie / Zimbabwe','Řeka Zambezi','Afrika','Přírodní původ','Přírodní div (bez slohu)',-17.9243,25.8572,'894','Victoria_Falls','Viktoriiny_vodopády','natural'],
      ['lm-kilimanjaro','Kilimandžáro','Tanzanie','SV Tanzanie','Afrika','Přírodní původ','Přírodní div (bez slohu)',-3.0674,37.3556,'834','Mount_Kilimanjaro','Kilimandžáro','natural'],
      ['lm-lalibela','Skalní kostely v Lalibele','Etiopie','Amhara','Afrika','Středověk (12.–13. stol.)','Etiopská středověká arch.',12.0319,39.0412,'231','Rock-Hewn_Churches,_Lalibela','Lalibela','church'],
      ['lm-djenne','Velká mešita v Djenné','Mali','Djenné','Afrika','Moderní (1907, trad. 13. stol.)','Súdánsko-sahelský sloh',13.9052,-4.5554,'466','Great_Mosque_of_Djenné','Velká_mešita_v_Djenné','church'],
      ['lm-tablemtn','Stolová hora','Jihoafrická republika','Kapské Město','Afrika','Přírodní původ','Přírodní div (bez slohu)',-33.9628,18.4098,'710','Table_Mountain','Stolová_hora','natural'],
      ['lm-baobabs','Alej baobabů','Madagaskar','Menabe','Afrika','Přírodní původ','Přírodní div (bez slohu)',-20.2509,44.4184,'450','Avenue_of_the_Baobabs','Alej_baobabů','natural'],
      ['lm-carthage','Kartágo','Tunisko','U Tunisu','Afrika','Starověk (9. stol. př. n. l.)','Fénický a římský (antika)',36.8529,10.3233,'788','Carthage','Kartágo','ruins'],

      // Severní Amerika (10)
      ['lm-liberty','Socha Svobody','Spojené státy americké','New York','Severní Amerika','Novověk (1886)','Neoklasicismus',40.6892,-74.0445,'840','Statue_of_Liberty','Socha_Svobody','statue'],
      ['lm-goldengate','Golden Gate Bridge','Spojené státy americké','San Francisco','Severní Amerika','Moderní doba (1937)','Art deco',37.8199,-122.4783,'840','Golden_Gate_Bridge','Golden_Gate_Bridge','bridge'],
      ['lm-grandcanyon','Grand Canyon','Spojené státy americké','Arizona','Severní Amerika','Přírodní původ','Přírodní div (bez slohu)',36.1069,-112.1129,'840','Grand_Canyon','Grand_Canyon','natural'],
      ['lm-rushmore','Mount Rushmore','Spojené státy americké','Jižní Dakota','Severní Amerika','Moderní doba (1941)','Monumentální realismus',43.8791,-103.4591,'840','Mount_Rushmore','Mount_Rushmore','statue'],
      ['lm-chichenitza','Chichén Itzá','Mexiko','Yucatán','Severní Amerika','Středověk (9.–12. stol.)','Maysko-toltécký sloh',20.6843,-88.5678,'484','Chichen_Itza','Chichén_Itzá','pyramid'],
      ['lm-teotihuacan','Teotihuacán','Mexiko','U Ciudad de México','Severní Amerika','Starověk (1.–7. stol.)','Předkolumbovský (mezoamerický)',19.6925,-98.8438,'484','Teotihuacan','Teotihuacán','pyramid'],
      ['lm-niagara','Niagarské vodopády','Kanada / USA','Ontario / New York','Severní Amerika','Přírodní původ','Přírodní div (bez slohu)',43.0799,-79.0747,'124','Niagara_Falls','Niagarské_vodopády','natural'],
      ['lm-cntower','CN Tower','Kanada','Toronto','Severní Amerika','Moderní doba (1976)','Modernismus (brutalismus)',43.6426,-79.3871,'124','CN_Tower','CN_Tower','tower'],
      ['lm-tikal','Tikal','Guatemala','Petén','Severní Amerika','Starověk – středověk','Klasický mayský sloh',17.222,-89.6237,'320','Tikal','Tikal','pyramid'],
      ['lm-panamacanal','Panamský průplav','Panama','Panamská šíje','Severní Amerika','Moderní doba (1914)','Industriální inženýrství',9.08,-79.68,'591','Panama_Canal','Panamský_průplav','bridge'],

      // Jižní Amerika (7)
      ['lm-machupicchu','Machu Picchu','Peru','Andy (Cusco)','Jižní Amerika','Středověk (15. stol.)','Incká architektura',-13.1631,-72.545,'604','Machu_Picchu','Machu_Picchu','ruins'],
      ['lm-christredeemer','Socha Krista Spasitele','Brazílie','Rio de Janeiro','Jižní Amerika','Moderní doba (1931)','Art deco',-22.9519,-43.2105,'076','Christ_the_Redeemer_(statue)','Socha_Krista_Spasitele','statue'],
      ['lm-iguazu','Vodopády Iguaçu','Argentina / Brazílie','Misiones / Paraná','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',-25.6953,-54.4367,'032','Iguazu_Falls','Vodopády_Iguaçu','natural'],
      ['lm-uyuni','Salar de Uyuni','Bolívie','Altiplano','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',-20.1338,-67.4891,'068','Salar_de_Uyuni','Salar_de_Uyuni','natural'],
      ['lm-nazca','Obrazce na planině Nazca','Peru','Poušť Nazca','Jižní Amerika','Starověk (cca 200 př. n. l.–600)','Předkolumbovské (kultura Nazca)',-14.739,-75.13,'604','Nazca_Lines','Obrazce_na_planině_Nazca','ruins'],
      ['lm-angelfalls','Angelův vodopád','Venezuela','NP Canaima','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',5.9675,-62.5356,'862','Angel_Falls','Salto_Ángel','natural'],
      ['lm-torresdelpaine','Torres del Paine','Chile','Patagonie','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',-50.9423,-73.4068,'152','Torres_del_Paine_National_Park','Národní_park_Torres_del_Paine','natural'],

      // Austrálie a Oceánie (5)
      ['lm-sydneyopera','Opera v Sydney','Austrálie','Sydney','Austrálie a Oceánie','Moderní doba (1973)','Expresionistický modernismus',-33.8568,151.2153,'036','Sydney_Opera_House','Opera_v_Sydney','palace'],
      ['lm-uluru','Uluru (Ayers Rock)','Austrálie','Severní teritorium','Austrálie a Oceánie','Přírodní původ','Přírodní div (bez slohu)',-25.3444,131.0369,'036','Uluru','Uluru','natural'],
      ['lm-gbr','Velký bariérový útes','Austrálie','Queensland','Austrálie a Oceánie','Přírodní původ','Přírodní div (bez slohu)',-18.2871,147.6992,'036','Great_Barrier_Reef','Velký_bariérový_útes','natural'],
      ['lm-moai','Sochy Moai (Velikonoční ostrov)','Chile (Polynésie)','Rapa Nui','Austrálie a Oceánie','Středověk (13.–16. stol.)','Polynéské (rapanuiské) umění',-27.1258,-109.277,'152','Moai','Moai','statue'],
      ['lm-milfordsound','Milford Sound','Nový Zéland','Jižní ostrov','Austrálie a Oceánie','Přírodní původ','Přírodní div (bez slohu)',-44.6716,167.9256,'554','Milford_Sound','Milford_Sound','natural'],
      ['lm-notredame','Katedrála Notre-Dame','Francie','Paříž','Evropa','Středověk (1163–1345)','Gotika',48.853,2.3499,'250','Notre-Dame_de_Paris','Katedrála_Notre-Dame_(Paříž)','church'],
      ['lm-pompeii','Pompeje','Itálie','Kampánie (pod Vesuvem)','Evropa','Starověk (zničeny 79 n. l.)','Antika (římský sloh)',40.7462,14.4989,'380','Pompeii','Pompeje','ruins'],
      ['lm-kolnerdom','Kolínský dóm','Německo','Kolín nad Rýnem','Evropa','Středověk–novověk (1248–1880)','Gotika',50.9413,6.9583,'276','Cologne_Cathedral','Katedrála_svatého_Petra_(Kolín_nad_Rýnem)','church'],
      ['lm-meteora','Kláštery Meteora','Řecko','Thesálie','Evropa','Středověk (od 14. stol.)','Byzantská architektura',39.7217,21.6306,'300','Meteora','Meteora','temple'],
      ['lm-fushimiinari','Svatyně Fušimi Inari','Japonsko','Kjóto','Asie','Středověk (od 711)','Šintoistická architektura',34.9671,135.7727,'392','Fushimi_Inari-taisha','Fušimi_Inari-taiša','temple'],
      ['lm-burjalarab','Burdž al-Arab','Spojené arabské emiráty','Dubaj','Asie','Moderní doba (1999)','High-tech architektura',25.1412,55.1852,'784','Burj_Al_Arab','Burdž_al-Arab','tower'],
      ['lm-bagan','Chrámy v Baganu','Myanmar','Mandalaj','Asie','Středověk (9.–13. stol.)','Buddhistická architektura',21.1717,94.8585,'104','Bagan','Bagan','temple'],
      ['lm-templeofheaven','Chrám nebes','Čína','Peking','Asie','Novověk (1420)','Čínská císařská architektura',39.8822,116.4066,'156','Temple_of_Heaven','Chrám_nebes','temple'],
      ['lm-karnak','Chrámový komplex v Karnaku','Egypt','Luxor','Afrika','Starověk (od 2000 př. n. l.)','Starověký Egypt',25.7188,32.6573,'818','Karnak','Karnak','temple'],
      ['lm-aitbenhaddou','Ajt Ben Haddú','Maroko','Vysoký Atlas','Afrika','Novověk (od 17. stol.)','Berberská hliněná architektura',31.047,-7.1299,'504','Aït_Benhaddou','Aït_Benhaddou','wall'],
      ['lm-ngorongoro','Kráter Ngorongoro','Tanzanie','Arusha','Afrika','Přírodní původ','Přírodní div (bez slohu)',-3.1618,35.5877,'834','Ngorongoro_Conservation_Area','Ngorongoro','natural'],
      ['lm-empirestate','Empire State Building','USA','New York','Severní Amerika','Moderní doba (1931)','Art deco',40.7484,-73.9857,'840','Empire_State_Building','Empire_State_Building','tower'],
      ['lm-yellowstone','Yellowstone (Grand Prismatic)','USA','Wyoming','Severní Amerika','Přírodní původ','Přírodní div (bez slohu)',44.525,-110.8382,'840','Grand_Prismatic_Spring','Grand_Prismatic_Spring','natural'],
      ['lm-palenque','Palenque','Mexiko','Chiapas','Severní Amerika','Starověk–středověk (3.–8. stol.)','Mayská architektura',17.4839,-92.0461,'484','Palenque','Palenque','pyramid'],
      ['lm-peritomoreno','Ledovec Perito Moreno','Argentina','Patagonie','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',-50.4957,-73.1376,'032','Perito_Moreno_Glacier','Perito_Moreno','natural'],
      ['lm-titicaca','Jezero Titicaca','Peru / Bolívie','Andy','Jižní Amerika','Přírodní původ','Přírodní div (bez slohu)',-15.8402,-69.3354,'604','Lake_Titicaca','Titicaca','natural'],
      ['lm-brasilia-cathedral','Katedrála v Brasílii','Brazílie','Brasília','Jižní Amerika','Moderní doba (1970)','Modernismus (Oscar Niemeyer)',-15.7983,-47.8756,'076','Cathedral_of_Brasília','Katedrála_Zjevení_Panny_Marie','church'],
      ['lm-twelveapostles','Dvanáct apoštolů','Austrálie','Victoria (Great Ocean Road)','Austrálie a Oceánie','Přírodní původ','Přírodní div (bez slohu)',-38.6659,143.1048,'036','The_Twelve_Apostles_(Victoria)','Dvanáct_apoštolů_(Victoria)','natural'],
      ['lm-harbourbridge','Sydney Harbour Bridge','Austrálie','Sydney','Austrálie a Oceánie','Moderní doba (1932)','Industriální architektura',-33.8523,151.2108,'036','Sydney_Harbour_Bridge','Sydney_Harbour_Bridge','bridge'],
      ['lm-mountcook','Aoraki / Mount Cook','Nový Zéland','Jižní ostrov','Austrálie a Oceánie','Přírodní původ','Přírodní div (bez slohu)',-43.595,170.1418,'554','Aoraki_/_Mount_Cook','Mount_Cook','natural']
    ];

    /* =========================================================================
       2D. BALÍČEK 4: SVĚT ZVÍŘAT (72 karet)
       Formát: [id, name, trida, oblast, dobaDoziti, potrava, tajnyFakt([[odpoved|napoveda]]), lat, lon, mapScale, rangePts, wikiEn, wikiCs, artType]
       ========================================================================= */
    var RAW_ANIMALS = [
      // Savci (26)
      ['an-lion','Lev pustinný','Savec','Subsaharská Afrika','10–14 let','Masožravec','Jeho řev je v tiché noci slyšet až na [[8|kolik?]] km',-2.3,34.8,165,[[34.8,-2.3,22],[22,-20,16]],'Lion','Lev','mammal_cat'],
      ['an-elephant','Slon africký','Savec','Subsaharská Afrika','60–70 let','Býložravec','Březost samice (rekord savců) trvá [[22|počet]] měsíců',-18.5,24.5,165,[[24.5,-18.5,20],[35,-3,18]],'African_bush_elephant','Slon_africký','mammal_large'],
      ['an-cheetah','Gepard štíhlý','Savec','Afrika a Írán','10–12 let','Masožravec','Neumí řvát jako velké kočky, jen [[mňouká a přede|jaký zvuk?]]',-20.5,17.5,165,[[17.5,-20.5,18],[36,-2,16]],'Cheetah','Gepard_štíhlý','mammal_cat'],
      ['an-giraffe','Žirafa','Savec','Subsaharská Afrika','20–25 let','Býložravec','Má stejně krčních obratlů jako člověk: přesně [[7|počet]]',-1.5,36.5,165,[[36.5,-1.5,19],[20,-21,16]],'Giraffe','Žirafa','mammal_large'],
      ['an-tiger','Tygr ussurijský','Savec','Východní Asie (Rusko, Čína)','14–18 let','Masožravec','Pruhy nemá jen na srsti, ale přímo na [[kůži|kde ještě?]]',45.0,135.0,185,[[135,45,16]],'Siberian_tiger','Tygr_ussurijský','mammal_cat'],
      ['an-panda','Panda velká','Savec','Střední Čína','15–20 let','Býložravec (bambus)','Na tlapce má nepravý [[šestý palec|co navíc?]] na bambus',31.0,103.5,195,[[103.5,31,14]],'Giant_panda','Panda_velká','mammal_bear'],
      ['an-polarbear','Medvěd lední','Savec','Arktida','20–25 let','Masožravec','Pod průhlednou srstí má ve skutečnosti [[černou|jakou barvu?]] kůži',74.0,-40.0,68,[[-40,74,16],[20,78,14],[-140,72,15]],'Polar_bear','Medvěd_lední','mammal_bear'],
      ['an-kangaroo','Klokan rudý','Savec','Austrálie','12–18 let','Býložravec','Kvůli ocasu a nohám neumí chodit [[pozpátku|jakým směrem?]]',-25.0,134.0,185,[[134,-25,24]],'Red_kangaroo','Klokan_rudý','mammal_other'],
      ['an-koala','Koala medvídkovitý','Savec','Východní Austrálie','13–18 let','Býložravec (eukalyptus)','Má téměř nerozeznatelné [[otisky prstů|co?]] od lidských',-31.0,151.0,185,[[151,-31,14],[145,-37,11]],'Koala','Koala_medvídkovitý','mammal_other'],
      ['an-bluewhale','Plejtvák obrovský','Savec','Všechny oceány','80–90 let','Masožravec (kril)','Samotný jeho jazyk váží tolik co [[dospělý slon|jaké zvíře?]]',-15.0,-25.0,68,[[-30,20,20],[155,-30,18],[-110,-25,20]],'Blue_whale','Plejtvák_obrovský','mammal_marine'],
      ['an-orca','Kosatka dravá','Savec','Všechny oceány','50–80 let','Masožravec','Patří do čeledi [[delfínovitých|jaká čeleď?]] a má vlastní dialekt',48.0,-125.0,68,[[-125,48,16],[5,65,16],[-60,-55,16]],'Orca','Kosatka_dravá','mammal_marine'],
      ['an-dolphin','Delfín skákavý','Savec','Teplé a mírné oceány','40–50 let','Masožravec (ryby)','Aby se neutopil, spí vždy jen [[půlkou mozku|jak spí?]]',28.0,-78.0,68,[[-78,28,18],[15,38,15],[150,-25,18]],'Common_bottlenose_dolphin','Delfín_skákavý','mammal_marine'],
      ['an-gorilla','Gorila horská','Savec','Střední Afrika','35–40 let','Býložravec','Místo prstů má každý jedinec unikátní otisk [[nosu|část těla]]',-1.4,29.6,190,[[29.6,-1.4,13]],'Mountain_gorilla','Gorila_horská','mammal_primate'],
      ['an-orangutan','Orangutan bornejský','Savec','Jihovýchodní Asie (Borneo)','35–45 let','Všežravec (ovoce)','Každý večer si v koruně stromu staví nové [[hnízdo|co staví?]]',1.0,114.5,200,[[114.5,1,15]],'Bornean_orangutan','Orangutan_bornejský','mammal_primate'],
      ['an-wolf','Vlk obecný','Savec','Severní polokoule','6–10 let','Masožravec','Za jedinou noc dokáže bez zastavení uběhnout [[60|kolik?]] km',56.0,25.0,68,[[25,56,18],[-105,54,20],[95,58,20]],'Wolf','Vlk_obecný','mammal_canid'],
      ['an-brownbear','Medvěd hnědý','Savec','Evropa, Asie, Sev. Amerika','20–30 let','Všežravec','V zimním spánku mu tep klesne na [[8|počet]] tepů/min',55.0,45.0,68,[[20,49,14],[80,58,20],[-125,58,18]],'Brown_bear','Medvěd_hnědý','mammal_bear'],
      ['an-rhino','Nosorožec tuponosý','Savec','Jižní a východní Afrika','40–50 let','Býložravec','Jeho roh není kost, ale stlačený [[keratin|jaká látka?]]',-24.5,29.0,165,[[29,-24.5,16],[34,1,12]],'White_rhinoceros','Nosorožec_tuponosý','mammal_large'],
      ['an-hippo','Hroch obojživelný','Savec','Subsaharská Afrika','40–50 let','Býložravec','Vylučuje [[červený pot|jakou tekutinu?]], jenž chrání před sluncem',-5.0,31.0,165,[[31,-5,22],[18,-15,16]],'Hippopotamus','Hroch_obojživelný','mammal_large'],
      ['an-snowleopard','Irbiš (Levhart sněžný)','Savec','Střední Asie (Himálaj)','10–12 let','Masožravec','Ve skalách dokáže skočit do dálky až [[15|kolik?]] metrů',36.0,82.0,165,[[82,36,22]],'Snow_leopard','Irbis','mammal_cat'],
      ['an-jaguar','Jaguár americký','Savec','Střední a Jižní Amerika','12–15 let','Masožravec','Má tak silný skus, že prokousne i [[želví krunýř|co tvrdého?]]',-6.0,-60.0,150,[[-60,-6,26],[-90,17,12]],'Jaguar','Jaguár_americký','mammal_cat'],
      ['an-camel','Velbloud dvouhrbý','Savec','Střední Asie (Gobi)','35–45 let','Býložravec','V hrbech neskladuje vodu, ale zásobu [[tuku|jaké látky?]]',43.0,102.0,170,[[102,43,20]],'Bactrian_camel','Velbloud_dvouhrbý','mammal_large'],
      ['an-sloth','Lenochod tříprstý','Savec','Střední a Jižní Amerika','20–30 let','Býložravec','Strávit jediné listové jídlo mu trvá až [[30|počet]] dní',-3.0,-62.0,155,[[-62,-3,24]],'Three-toed_sloth','Lenochod_tříprstý','mammal_other'],
      ['an-platypus','Ptakopysk podivný','Savec','Východní Austrálie','10–17 let','Masožravec (bezobratlí)','Pod UV světlem mu srst září [[modrozeleně|jakou barvou?]]',-34.0,149.0,185,[[149,-34,15],[146,-42,10]],'Platypus','Ptakopysk_podivný','mammal_other'],
      ['an-lemur','Lemur kata','Savec','Madagaskar','16–19 let','Všežravec','Samci bojují o území pomocí [[pachových|jakých?]] ocasů',-22.5,45.5,210,[[45.5,-22.5,14]],'Ring-tailed_lemur','Lemur_kata','mammal_primate'],
      ['an-lynx','Rys ostrovid','Savec','Evropa a Asie (i ČR)','12–17 let','Masožravec','Štětičky na uších fungují jako antény pro [[sluch|který smysl?]]',50.0,18.0,150,[[18,50,18],[45,60,20]],'Eurasian_lynx','Rys_ostrovid','mammal_cat'],
      ['an-capybara','Kapybara','Savec','Jižní Amerika','8–10 let','Býložravec','Před predátory vydrží pod vodou až [[5|počet]] minut',-12.0,-58.0,155,[[-58,-12,26]],'Capybara','Kapybara','mammal_other'],

      // Ptáci (14)
      ['an-penguin','Tučňák císařský','Pták','Antarktida','15–20 let','Masožravec (ryby, kril)','Samec zahřívá vejce na nohou bez jídla [[2|počet]] měsíce',-68.0,15.0,68,[[15,-68,18],[-60,-65,16],[120,-68,16]],'Emperor_penguin','Tučňák_císařský','bird'],
      ['an-ostrich','Pštros dvouprstý','Pták','Afrika','30–40 let','Všežravec','Jeho oko je větší než jeho vlastní [[mozek|který orgán?]]',-5.0,34.0,155,[[34,-5,20],[21,-24,18]],'Common_ostrich','Pštros_dvouprstý','bird'],
      ['an-falcon','Sokol stěhovavý','Pták','Celý svět (kromě Antarktidy)','12–15 let','Masožravec (ptáci)','Ve střemhlavém letu dosáhne rychlosti [[389|kolik?]] km/h',48.0,15.0,68,[[15,48,18],[-95,42,18],[135,-25,18]],'Peregrine_falcon','Sokol_stěhovavý','bird'],
      ['an-eagle','Orel bělohlavý','Pták','Severní Amerika','20–30 let','Masožravec (ryby)','Jeho obří hnízdo může vážit až [[2|kolik?]] tuny',50.0,-105.0,135,[[-105,50,26]],'Bald_eagle','Orel_bělohlavý','bird'],
      ['an-hummingbird','Kolibřík','Pták','Amerika','3–5 let','Nektar a drobný hmyz','Jako jediný pták na světě umí létat [[pozpátku|jakým směrem?]]',2.0,-74.0,115,[[-74,2,24],[-98,22,18]],'Hummingbird','Kolibříkovití','bird'],
      ['an-flamingo','Plameňák růžový','Pták','Afrika, J Evropa, JZ Asie','20–30 let','Všežravec (korýši, řasy)','Mláďata se líhnou [[šedobílá|jaké barvy?]], růžoví až z potravy',35.0,15.0,135,[[15,35,20],[36,-2,16]],'Greater_flamingo','Plameňák_růžový','bird'],
      ['an-toucan','Tukan obrovský','Pták','Jižní Amerika','15–20 let','Všežravec (ovoce, hmyz)','Obří zobák mu slouží k odvádění [[tepla|čeho?]] z těla',-15.0,-55.0,160,[[-55,-15,22]],'Toco_toucan','Tukan_obrovský','bird'],
      ['an-macaw','Ara arakanga','Pták','Střední a Jižní Amerika','40–50 let','Býložravec (ořechy, ovoce)','Jedy z plodů neutralizuje pojídáním říčního [[jílu|čeho?]]',-4.0,-64.0,150,[[-64,-4,24],[-86,12,12]],'Scarlet_macaw','Ara_arakanga','bird'],
      ['an-owl','Výr velký','Pták','Evropa a Asie (i ČR)','20–25 let','Masožravec','Hlavu dokáže otočit o [[270|kolik?]] stupňů',50.0,20.0,140,[[20,50,22],[65,55,20]],'Eurasian_eagle-owl','Výr_velký','bird'],
      ['an-albatross','Albatros stěhovavý','Pták','Jižní oceány','40–50 let','Masožravec (ryby, olihně)','V mládí létá nad oceánem bez přistání až [[6|počet]] let',-48.0,30.0,68,[[30,-48,18],[-60,-50,18],[150,-48,18]],'Wandering_albatross','Albatros_stěhovavý','bird'],
      ['an-kiwi','Kivi jižní','Pták','Nový Zéland','30–40 let','Hmyzožravec','Jako jediný pták má nozdry až na [[špičce zobáku|kde?]]',-43.5,170.5,210,[[170.5,-43.5,14]],'Southern_brown_kiwi','Kivi_jižní','bird'],
      ['an-peacock','Páv korunkatý','Pták','Jižní Asie (Indie, Srí Lanka)','15–20 let','Všežravec','Barevná vlečka neroste z ocasu, ale ze [[zad|část těla]]',21.0,79.0,185,[[79,21,20]],'Indian_peafowl','Páv_korunkatý','bird'],
      ['an-condor','Kondor andský','Pták','Jižní Amerika (Andy)','50–70 let','Mrchožrout','Bez jediného mávnutí křídel uplachtí přes [[170|kolik?]] km',-22.0,-69.0,150,[[-69,-22,22]],'Andean_condor','Kondor_andský','bird'],
      ['an-kingfisher','Ledňáček říční','Pták','Evropa, Asie, S Afrika (i ČR)','2–5 let','Masožravec (drobné rybky)','Jeho zobák inspiroval tvar japonského vlaku [[Šinkansen|název vlaku]]',50.0,15.0,135,[[15,50,22],[105,30,20]],'Common_kingfisher','Ledňáček_říční','bird'],

      // Plazi (10)
      ['an-crocodile','Krokodýl mořský','Plaz','JV Asie a severní Austrálie','60–70 let','Masožravec','Pro lepší potápění a trávení polyká [[kameny|co polyká?]]',-12.0,132.0,160,[[132,-12,18],[110,2,18]],'Saltwater_crocodile','Krokodýl_mořský','reptile'],
      ['an-komodo','Varan komodský','Plaz','Indonésie (ostrov Komodo)','25–30 let','Masožravec','Samice se umí rozmnožit i bez [[samce|bez koho?]] (partenogeneze)',-8.6,119.5,215,[[119.5,-8.6,13]],'Komodo_dragon','Varan_komodský','reptile'],
      ['an-tortoise','Želva sloní','Plaz','Galapágy (Ekvádor)','100–150 let','Býložravec','Bez potravy a vody vydrží až [[1|kolik?]] rok',-0.7,-90.5,195,[[-90.5,-0.7,13]],'Galápagos_tortoise','Želva_sloní','reptile'],
      ['an-anaconda','Anakonda velká','Plaz','Jižní Amerika (Amazonie)','10–15 let','Masožravec','Pro číhání pod vodou má oči a nozdry na [[vrcholu hlavy|kde?]]',-4.0,-62.0,155,[[-62,-4,24]],'Green_anaconda','Anakonda_velká','reptile'],
      ['an-cobra','Kobra královská','Plaz','Jižní a jihovýchodní Asie','15–20 let','Masožravec (jiní hadi)','Jako jediný had na světě si pro vejce staví [[hnízdo|co staví?]]',16.0,100.0,165,[[100,16,22],[78,18,16]],'King_cobra','Kobra_královská','reptile'],
      ['an-chameleon','Chameleon jemenský','Plaz','Arabský poloostrov (Jemen)','5–8 let','Hmyzožravec','Jeho jazyk je [[delší než tělo|jak dlouhý?]] a vystřelí za 0,07 s',15.5,44.5,200,[[44.5,15.5,14]],'Veiled_chameleon','Chameleon_jemenský','reptile'],
      ['an-seaturtle','Kareta obrovská','Plaz','Tropické a subtropické oceány','70–80 let','Býložravec (mořská tráva)','Pohlaví mláďat určuje [[teplota písku|co v hnízdě?]]',18.0,-75.0,68,[[-75,18,18],[145,-18,18],[55,-10,18]],'Green_sea_turtle','Kareta_obrovská','reptile'],
      ['an-mamba','Mamba černá','Plaz','Subsaharská Afrika','10–12 let','Masožravec','Jméno nemá po barvě kůže, ale po černém [[vnitřku tlamy|část těla]]',-15.0,28.0,165,[[28,-15,22]],'Black_mamba','Mamba_černá','reptile'],
      ['an-iguana','Leguán mořský','Plaz','Galapágy (Ekvádor)','12–20 let','Býložravec (mořské řasy)','Přebytečnou mořskou sůl z těla doslova [[vykýchává|jak se zbavuje?]]',-0.6,-90.8,195,[[-90.8,-0.6,13]],'Marine_iguana','Leguán_mořský','reptile'],
      ['an-alligator','Aligátor severoamerický','Plaz','Jihovýchod USA','35–50 let','Masožravec','Za život mu postupně doroste až [[3 000|počet]] zubů',28.5,-82.0,175,[[-82,28.5,18]],'American_alligator','Aligátor_severoamerický','reptile'],

      // Ryby (9)
      ['an-greatwhite','Žralok bílý','Ryba','Mírné a subtropické oceány','40–70 let','Masožravec','Když přestane plavat, [[udusí se|co se stane?]] bez proudu vody',-34.0,18.5,68,[[18.5,-34,16],[145,-35,16],[-122,36,16]],'Great_white_shark','Žralok_bílý','fish'],
      ['an-whaleshark','Žralok obrovský (velrybí)','Ryba','Tropické oceány','70–100 let','Plankton a drobné rybky','Drobné zubní šupinky má místo víček i na [[očích|kde?]]',10.0,123.0,68,[[123,10,18],[-87,21,16],[50,-5,18]],'Whale_shark','Žralok_obrovský','fish'],
      ['an-manta','Manta obrovská','Ryba','Tropické a subtropické oceány','40–50 let','Plankton','Ze všech ryb má největší [[mozek|který orgán?]] v poměru k tělu',-2.0,118.0,68,[[118,-2,18],[-105,18,16],[73,4,16]],'Giant_oceanic_manta_ray','Manta_obrovská','fish'],
      ['an-clownfish','Klaun očkatý','Ryba','Indický a Tichý oceán','6–10 let','Všežravec','Všichni se rodí jako [[samci|jaké pohlaví?]], nejsilnější změní pohlaví',-8.0,130.0,150,[[130,-8,22]],'Ocellaris_clownfish','Klaun_očkatý','fish'],
      ['an-piranha','Piraňa obecná','Ryba','Jižní Amerika (Amazonka)','8–10 let','Masožravec / všežravec','Pod vodou se dorozumívá hlasitým [[štěkáním|jakým zvukem?]]',-4.0,-60.0,155,[[-60,-4,24]],'Red-bellied_piranha','Piraňa_obecná','fish'],
      ['an-seahorse','Koníček mořský','Ryba','Mírné a tropické moře','1–5 let','Masožravec (korýši)','Nemá [[žaludek|který orgán?]], a tak musí jíst skoro celý den',38.0,15.0,68,[[15,38,16],[-78,24,16],[148,-24,16]],'Seahorse','Koníček_(rod)','fish'],
      ['an-sailfish','Plachetník širokoploutvý','Ryba','Tropické a teplé oceány','4–7 let','Masožravec (ryby)','Při lovu bleskově [[mění barvu|co dělá?]], aby zmátl hejno',15.0,-90.0,68,[[-90,15,18],[65,10,18],[160,0,18]],'Sailfish','Plachetník_širokoploutvý','fish'],
      ['an-electriceel','Paúhoř elektrický','Ryba','Jižní Amerika (Amazonie)','10–15 let','Masožravec','Dokáže vygenerovat elektrický výboj až [[860|kolik?]] voltů',-3.0,-63.0,155,[[-63,-3,22]],'Electric_eel','Paúhoř_elektrický','fish'],
      ['an-salmon','Losos obecný','Ryba','Severní Atlantik a řeky','4–6 let','Masožravec','Rodnou řeku najde po tisících km podle [[čichu|který smysl?]]',60.0,5.0,125,[[5,60,20],[-55,50,18]],'Atlantic_salmon','Losos_obecný','fish'],

      // Obojživelníci (6)
      ['an-axolotl','Axolotl mexický','Obojživelník','Mexiko (jezero Xochimilco)','10–15 let','Masožravec','Kromě končetin mu doroste i část [[srdce a mozku|které orgány?]]',19.3,-99.1,195,[[-99.1,19.3,13]],'Axolotl','Axolotl_mexický','amphibian'],
      ['an-poisondart','Pralesnička strašná','Obojživelník','Kolumbie (Jižní Amerika)','5–10 let','Hmyzožravec','Jed jediného jedince by stačil na [[10|počet]] dospělých lidí',3.5,-77.0,190,[[-77,3.5,13]],'Golden_poison_frog','Pralesnička_strašná','amphibian'],
      ['an-salamander','Mlok skvrnitý','Obojživelník','Střední a jižní Evropa (i ČR)','15–20 let','Masožravec (bezobratlí)','Žlutočerné skvrny varují predátory před kožním [[jedem|čím?]]',49.5,14.5,175,[[14.5,49.5,20]],'Fire_salamander','Mlok_skvrnitý','amphibian'],
      ['an-redeyedfrog','Listovnice červenooká','Obojživelník','Střední Amerika','4–5 let','Hmyzožravec','Přes zavřená víčka vidí díky [[třetímu víčku|čemu?]]',10.0,-84.0,195,[[-84,10,16]],'Agalychnis_callidryas','Listovnice_červenooká','amphibian'],
      ['an-giantsalamander','Velemlok japonský','Obojživelník','Japonsko','50–60 let','Masožravec','Kyslík z vody dýchá téměř výhradně přes [[kůži|jaký orgán?]]',35.2,136.0,215,[[136,35.2,13]],'Japanese_giant_salamander','Velemlok_japonský','amphibian'],
      ['an-treefrog','Rosnička zelená','Obojživelník','Evropa (i ČR)','5–8 let','Hmyzožravec','Skřehotání samců z hrdelního vaku slyšíte na [[1|kolik?]] km',49.0,16.0,165,[[16,49,22]],'European_tree_frog','Rosnička_zelená','amphibian'],

      // Hmyz a bezobratlí (7)
      ['an-monarch','Monarcha stěhovavý','Hmyz a bezobratlí','Severní Amerika','2–9 měsíců','Nektar (housenky klejicha)','Tah do Mexika a zpět zvládnou postupně [[4|počet]] generace',32.0,-98.0,135,[[-98,32,24]],'Monarch_butterfly','Monarcha_stěhovavý','invertebrate'],
      ['an-honeybee','Včela medonosná','Hmyz a bezobratlí','Celý svět','5–7 týdnů (dělnice)','Nektar a pyl','Na půl kila medu navštíví kolem [[2 milionů|počet]] květů',49.0,15.0,68,[[15,49,18],[-95,38,18],[135,-25,18]],'Western_honey_bee','Včela_medonosná','invertebrate'],
      ['an-octopus','Chobotnice obecná','Hmyz a bezobratlí','Oceány a Středozemní moře','1–2 roky','Masožravec','Má modrou krev a celkem [[3|počet]] srdce',37.0,16.0,68,[[16,37,16],[-75,26,16],[135,32,16]],'Common_octopus','Chobotnice_pobřežní','invertebrate'],
      ['an-mantis','Kudlanka nábožná','Hmyz a bezobratlí','Evropa, Asie, Afrika (i Morava)','6–12 měsíců','Masožravec (hmyz)','Jako jediný hmyz otočí hlavu o [[180|kolik?]] stupňů',46.0,17.0,145,[[17,46,20],[40,42,18]],'European_mantis','Kudlanka_nábožná','invertebrate'],
      ['an-stagbeetle','Roháč obecný','Hmyz a bezobratlí','Evropa (i ČR)','3–5 let (larva)','Míza stromů','Samčí „parohy“ jsou ve skutečnosti zvětšená [[kusadla|část hlavy]]',49.0,15.0,175,[[15,49,20]],'Lucanus_cervus','Roháč_obecný','invertebrate'],
      ['an-jellyfish','Talířovka ušatá (Medúza)','Hmyz a bezobratlí','Oceány a moře celého světa','6–12 měsíců','Plankton','Její tělo tvoří z [[95|kolik?]] % voda a nemá mozek',52.0,-5.0,68,[[-5,52,18],[-72,38,18],[138,34,18]],'Aurelia_aurita','Talířovka_ušatá','invertebrate'],
      ['an-tarantula','Sklípkan (Tarantule)','Hmyz a bezobratlí','Jižní a Střední Amerika','15–25 let','Masožravec','Na obranu ze zadečku vyčesává [[žahavé chloupky|co?]]',-6.0,-64.0,150,[[-64,-6,24],[-100,19,14]],'Tarantula','Sklípkanovití','invertebrate'],
      ['an-zebra','Zebra stepní','Savec','Východní a jižní Afrika','20–25 let','Býložravec (tráva)','Každý jedinec má jedinečný vzor pruhů a pod nimi [[černou|jakou barvu?]] kůži',-3,35,165,[[35,-3,18],[24,-22,16]],'Plains_zebra','Zebra_stepní','mammal_large'],
      ['an-meerkat','Surikata','Savec','Jižní Afrika (Kalahari)','12–14 let','Hmyz, pavouci, drobní obratlovci','Tmavé skvrny kolem očí jí v poušti fungují jako přírodní [[sluneční brýle|optická pomůcka]]',-24.5,21,185,[[21,-24.5,14]],'Meerkat','Surikata','mammal_other'],
      ['an-redpanda','Panda červená','Savec','Himálaj a jižní Čína','8–12 let','Býložravec (bambus)','Hustý pruhovaný ocas jí v horském mrazu slouží jako hřejivá [[přikrývka|na spaní]]',27.8,92,185,[[92,27.8,14]],'Red_panda','Panda_červená','mammal_bear'],
      ['an-narwhal','Narval jednorohý','Savec','Arktický oceán','40–50 let','Masožravec (ryby, hlavonožci)','Jeho slavný až třímetrový spirálovitý kel je ve skutečnosti přerostlý [[špičák|druh zubu]]',72,-68,75,[[-68,72,16],[10,77,14]],'Narwhal','Narval','mammal_marine'],
      ['an-puffin','Papuchalk severní','Pták','Severní Atlantik (Island, Norsko)','20–25 let','Rybožravec','Pestré barvy zobáku se objevují jen na jaře, na zimu jeho vnější vrstva [[odpadne|co se stane?]]',64.5,-18,95,[[-18,64.5,18],[12,68,14],[-55,50,14]],'Atlantic_puffin','Papuchalk_severní','bird'],
      ['an-barnowl','Sova pálená','Pták','Téměř celý svět (i ČR)','4–10 let','Masožravec (hlodavci)','V úplné tmě dokáže ulovit kořist výhradně podle [[sluchu|který smysl?]] díky asymetrickým uším',49.5,15,68,[[15,49.5,20],[-95,30,20],[135,-25,18]],'Barn_owl','Sova_pálená','bird'],
      ['an-whitestork','Čáp bílý','Pták','Evropa, Afrika a Blízký východ','20–30 let','Masožravec (žáby, hlodavci)','Místo zpěvu se na hnízdě s partnerem zdraví hlasitým [[klapáním zobáku|jaký zvuk?]]',50,16,115,[[16,50,20],[28,-10,20]],'White_stork','Čáp_bílý','bird'],
      ['an-pelican','Pelikán bílý','Pták','Jihovýchodní Evropa, Afrika a Asie','15–25 let','Rybožravec','Do pružného hrdelního vaku pod zobákem nabere až [[13|kolik?]] litrů vody s rybami',45.2,29.2,120,[[29.2,45.2,14],[34,-4,18],[68,26,15]],'Great_white_pelican','Pelikán_bílý','bird'],
      ['an-gharial','Gaviál indický','Plaz','Severní Indie a Nepál (Ganga)','40–60 let','Rybožravec','Dospělým samcům narůstá na špičce úzkých čelistí dutý výrůstek připomínající [[džbán|nádoba]]',26.5,81,195,[[81,26.5,12]],'Gharial','Gaviál_indický','reptile'],
      ['an-rattlesnake','Chřestýš diamantový','Plaz','Jihovýchod USA','10–20 let','Masožravec (hlodavci, ptáci)','Je nejtěžším jedovatým hadem Severní Ameriky a ve tmě vnímá kořist podle [[infračerveného záření|teplo těla]]',30,-82.5,175,[[-82.5,30,12]],'Eastern_diamondback_rattlesnake','Chřestýš_diamantový','reptile'],
      ['an-python','Krajta mřížkovaná','Plaz','Jihovýchodní Asie','15–25 let','Masožravec (savci, ptáci)','S délkou přes 6 metrů drží světový rekord jako [[nejdelší had|rekord]] na světě',5,105,165,[[105,5,18],[118,-2,16]],'Reticulated_python','Krajta_mřížkovaná','reptile'],
      ['an-hammerhead','Kladivoun velký','Ryba','Teplé oceány celého světa','20–30 let','Masožravec (rejnoci, ryby)','Široká hlava ve tvaru písmene T mu poskytuje panoramatický výhled celých [[360|úhel ve stupních]] stupňů',22,-76,68,[[-76,22,18],[145,-18,18],[55,10,18]],'Great_hammerhead','Kladivoun_velký','fish'],
      ['an-lionfish','Perutýn ohnivý','Ryba','Indo-Pacifik (i invazní v Karibiku)','10–15 let','Masožravec (menší ryby)','Jeho dlouhé vějířovité paprsky hřbetní ploutve ukrývají bolestivý [[jed|obranná látka]]',-8,128,125,[[128,-8,22],[65,-10,20],[-75,20,14]],'Red_lionfish','Perutýn_ohnivý','fish'],
      ['an-swordfish','Mečoun obecný','Ryba','Teplé a mírné oceány','9–15 let','Masožravec (ryby, hlavonožci)','Speciální orgán u očí mu dokáže ohřívat mozek a zrak v hluboké [[studené vodě|prostředí]]',32,-45,68,[[-45,32,20],[150,20,20],[70,-20,20]],'Swordfish','Mečoun_obecný','fish'],
      ['an-toad','Ropucha obecná','Obojživelník','Evropa a západní Asie (i ČR)','10–12 let','Hmyzožravec (i slimáci)','Za očima má velké příušní žlázy, které při ohrožení vylučují hořký [[jed|obranný sekret]]',50,15.5,145,[[15.5,50,20],[45,55,18]],'Common_toad','Ropucha_obecná','amphibian'],
      ['an-firebellytoad','Kuňka obecná','Obojživelník','Střední a východní Evropa (i ČR)','8–12 let','Hmyzožravec','Při nebezpečí se prohne do luku a ukáže predátorovi výstražné [[oranžové břicho|varovná část těla]]',50.5,20,165,[[20,50.5,16],[38,53,14]],'European_fire-bellied_toad','Kuňka_obecná','amphibian'],
      ['an-bullfrog','Skokan volský','Obojživelník','Severní Amerika (východ USA)','7–9 let','Masožravec (hmyz, rybky, ptáčata)','Jeho pulec se ve vodě vyvíjí nezvykle dlouho, často až [[2|počet]] roky',36.5,-86,155,[[-86,36.5,18]],'American_bullfrog','Skokan_volský','amphibian'],
      ['an-ladybug','Slunéčko sedmitečné','Hmyz a bezobratlí','Evropa, Asie a Severní Amerika','1–2 roky','Dravec (drobný hmyz)','Jediný dospělec dokáže za život zlikvidovat přes [[5 000|kolik?]] mšic',50,15,105,[[15,50,22],[85,50,22],[-95,40,18]],'Coccinella_septempunctata','Slunéčko_sedmitečné','invertebrate'],
      ['an-lobster','Humr americký','Hmyz a bezobratlí','Severozápadní Atlantik (USA, Kanada)','30–50 let','Všežravec (měkkýši, ryby)','Proslulé jasně červené zbarvení získává až po [[uvaření|úprava]], živý je tmavě modrozelený',43.5,-67,165,[[-67,43.5,12]],'American_lobster','Humr_americký','invertebrate'],
      ['an-coconutcrab','Krab palmový (kokosový)','Hmyz a bezobratlí','Ostrovy Indického a Tichého oceánu','40–60 let','Všežravec (plody, mršiny)','Je největším suchozemským členovcem planety a váží až [[4|kolik?]] kilogramy',-6,128,135,[[128,-6,20],[162,-12,16]],'Coconut_crab','Krab_palmový','invertebrate']
    ];

    function parseClozeFact(raw) {
      var str = String(raw || '');
      var m = str.match(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/);
      if (!m) {
        return { raw: str, plain: str, answer: '', hint: '', hasCloze: false };
      }
      return {
        raw: str,
        plain: str.replace(/\[\[([^|\]]+)(?:\|[^\]]+)?\]\]/g, '$1'),
        answer: m[1].trim(),
        hint: m[2] ? m[2].trim() : '',
        hasCloze: true
      };
    }

    function formatCzInt(n) {
      return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    function parseCzechStat(raw) {
      var str = String(raw || '').trim();
      var isPop = /obyv/i.test(str);
      var isElev = /m\s*n\.\s*m\./i.test(str);
      var nums = (str.match(/\d[\d\s]*/g) || [])
        .map((s) => Number(s.replace(/\s+/g, '')))
        .filter((n) => isFinite(n) && n > 0);

      if (!nums.length || (!isPop && !isElev)) {
        return null;
      }

      var lowBase = nums[0];
      var highBase = nums.length > 1 ? nums[1] : nums[0];
      var minVal = Math.round(lowBase * 0.8);
      var maxVal = Math.round(highBase * 1.2);

      let toleranceText = '';
      if (isPop) {
        if (highBase >= 1000000) {
          var a = (minVal / 1000000).toFixed(2).replace('.', ',');
          var b = (maxVal / 1000000).toFixed(2).replace('.', ',');
          toleranceText = `±20 %: ${a}–${b} mil.`;
        } else if (highBase >= 10000) {
          var a = highBase >= 100000
            ? String(Math.round(minVal / 1000))
            : (minVal / 1000).toFixed(1).replace('.', ',').replace(/,0$/, '');
          var b = highBase >= 100000
            ? String(Math.round(maxVal / 1000))
            : (maxVal / 1000).toFixed(1).replace('.', ',').replace(/,0$/, '');
          toleranceText = `±20 %: ${a}–${b} tis.`;
        } else {
          toleranceText = `±20 %: ${formatCzInt(minVal)}–${formatCzInt(maxVal)}`;
        }
      } else {
        toleranceText = `±20 %: ${formatCzInt(minVal)}–${formatCzInt(maxVal)} m`;
      }

      return {
        type: isPop ? 'population' : 'elevation',
        promptIcon: isPop ? '👥' : '⛰️',
        promptLabel: isPop ? 'Počet obyvatel' : 'Nadmořská výška',
        tolerancePct: 20,
        minVal,
        maxVal,
        toleranceText
      };
    }

    var CZECHIA_CARDS = RAW_CZECHIA.map((r) => {
      var fact = parseClozeFact(r[6]);
      var statInfo = parseCzechStat(r[5]);
      return {
        deck: 'czechia',
        id: r[0],
        code: r[0],
        name: r[1],
        secondary: r[2],
        category: r[2],
        rows: [r[1], r[2], r[3], r[4], r[5], fact.plain],
        fact,
        statInfo,
        lat: Number(r[7]),
        lon: Number(r[8]),
        wikiCs: r[9],
        photoWikiCs: r[11] || r[9],
        artType: r[10],
        commonsQuery: `${r[1]} Czech Republic`
      };
    });

    var LANDMARK_CARDS = RAW_LANDMARKS.map((r) => ({
      deck: 'landmarks',
      id: r[0],
      code: r[0],
      name: r[1],
      secondary: r[2],
      category: r[4],
      continent: r[4],
      rows: [r[1], r[2], r[3], r[4], r[5], r[6]],
      lat: Number(r[7]),
      lon: Number(r[8]),
      num: r[9],
      wikiEn: r[10],
      wikiCs: r[11],
      artType: r[12],
      commonsQuery: String(r[10] || r[1]).replace(/_/g, ' ')
    }));

    var ANIMAL_HABITAT_TYPES = {
      // Mořští živočichové (maska pouze na moře a oceány)
      'an-bluewhale': 'marine',
      'an-orca': 'marine',
      'an-dolphin': 'marine',
      'an-albatross': 'marine',
      'an-seaturtle': 'marine',
      'an-greatwhite': 'marine',
      'an-whaleshark': 'marine',
      'an-manta': 'marine',
      'an-clownfish': 'marine',
      'an-seahorse': 'marine',
      'an-sailfish': 'marine',
      'an-octopus': 'marine',
      'an-jellyfish': 'marine',
      // Obojživelné / pobřežní druhy (bez destruktivního ořezu souš/moře)
      'an-polarbear': 'both',
      'an-penguin': 'both',
      'an-crocodile': 'both',
      'an-iguana': 'both',
      'an-salmon': 'both',
      'an-narwhal': 'marine',
      'an-puffin': 'both',
      'an-hammerhead': 'marine',
      'an-lionfish': 'marine',
      'an-swordfish': 'marine',
      'an-lobster': 'marine'
    };

    var ANIMAL_CARDS = RAW_ANIMALS.map((r) => {
      var fact = parseClozeFact(r[6]);
      var habitatType = ANIMAL_HABITAT_TYPES[r[0]] || 'land';
      return {
        deck: 'animals',
        id: r[0],
        code: r[0],
        name: r[1],
        secondary: r[2],
        category: r[2],
        rows: [r[1], r[2], r[3], r[4], r[5], fact.plain],
        fact,
        lat: Number(r[7]),
        lon: Number(r[8]),
        mapScale: Number(r[9]),
        rangePts: r[10],
        habitatType,
        wikiEn: r[11],
        wikiCs: r[12],
        artType: r[13],
        commonsQuery: String(r[11] || r[1]).replace(/_/g, ' ')
      };
    });

    var DECK_CARDS = {
      flags: COUNTRIES,
      czechia: CZECHIA_CARDS,
      landmarks: LANDMARK_CARDS,
      animals: ANIMAL_CARDS
    };

    var CARD_LOOKUP = new Map();
    Object.keys(DECK_CARDS).forEach((deckId) => {
      DECK_CARDS[deckId].forEach((card) => {
        CARD_LOOKUP.set(`${deckId}:${card.id}`, card);
      });
    });

    Object.keys(DECK_META).forEach((deckId) => {
      const meta = DECK_META[deckId];
      meta.clozeFieldIndex = meta.fields.findIndex((field) => field.cloze);
      meta.toleranceFieldIndex = meta.fields.findIndex((field) => field.tolerance);
    });

    CARD_ICONS.city = CARD_ICONS.pin;

