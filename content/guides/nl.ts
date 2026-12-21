import type { LocaleGuides } from "./types";

export const nl: LocaleGuides = {
  ui: {
    hub: {
      slug: "gidsen",
      name: "Gidsen",
      title: "Gidsen: bankafschrift naar Excel, CSV en boekhouding | SaldoProof",
      description:
        "Gidsen voor boekhouders, accountants en financiële teams: bankafschriften van PDF naar Excel en CSV, importeren in Exact of Moneybird en saldi controleren.",
      h1: "Gidsen: bankafschriften, Excel en geverifieerde cijfers",
      lead: "Praktische gidsen voor boekhouders, accountants en financiële afdelingen die de transacties van een bankafschrift in een spreadsheet of boekhoudpakket nodig hebben, zonder overtypen en zonder gissen.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Gidsen",
      cta: "Zet een afschrift gratis om",
      ctaSecondary: "Zo werkt de verificatie",
      ctaNote: "Geen account nodig. De pdf wordt in het geheugen verwerkt en nooit opgeslagen.",
      faqTitle: "Veelgestelde vragen",
      related: "Meer gidsen",
      proofTitle: "De SaldoProof-controle",
      proofBody:
        "Elk lopend saldo moet volgen uit de regel erboven, en het hele afschrift moet sluiten: beginsaldo + bij − af = eindsaldo, tot op de cent. Wordt één cijfer verkeerd gelezen, dan wordt de regel gemarkeerd.",
      bottomTitle: "Probeer het met je eigen afschrift",
      bottomBody:
        "Sleep een pdf erin en zie binnen enkele seconden het saldobewijs. Verificatie is gratis en de eerste 10 regels download je gratis als CSV of Excel.",
    },
    homeFaq: {
      title: "Veelgestelde vragen",
      items: [
        {
          q: "Hoe zet ik een bankafschrift van pdf om naar Excel?",
          a: "Download het afschrift als pdf uit je internetbankieren en sleep het in SaldoProof. De engine bouwt de transacties regel voor regel op, bewijst elk saldo en laat je een XLSX-bestand downloaden met echte getallen en datums, plus een apart verificatieblad.",
        },
        {
          q: "Kan ik meerdere maanden tegelijk controleren?",
          a: "Ja. Selecteer of sleep alle pdf's tegelijk, tot 24. SaldoProof bewijst elk afschrift afzonderlijk en daarna de keten ertussen: elk eindsaldo moet op de cent gelijk zijn aan het volgende beginsaldo, zonder ontbrekende dagen en op dezelfde rekening. Een ontbrekend of gewijzigd afschrift is precies te zien waar de keten breekt. Het ketenbewijs is gratis.",
        },
        {
          q: "Is SaldoProof gratis?",
          a: "Verificatie is gratis en zonder account: je krijgt het volledige saldobewijs voor alle regels en kunt de eerste 10 regels exporteren als CSV of XLSX. Pro (€ 29 per maand) geeft onbeperkt regels en volledige export; Kantoor (€ 99 per maand) geeft 5 gebruikers voor administratiekantoren.",
        },
        {
          q: "Worden mijn afschriften opgeslagen?",
          a: "Nee. Pdf’s worden in het geheugen verwerkt en verwijderd zodra het antwoord is verstuurd. Er wordt niets naar schijf geschreven, gelogd of gebruikt om modellen te trainen.",
        },
        {
          q: "Gebruikt SaldoProof AI of OCR?",
          a: "Nee. Het uitlezen is deterministisch: elk bedrag wordt uit de tekstlaag van de pdf gelezen op basis van de exacte positie op de pagina. Dezelfde pdf geeft altijd hetzelfde resultaat, en het saldobewijs laat zien of het klopt.",
        },
        {
          q: "Welke banken worden ondersteund?",
          a: "SaldoProof leest digitale afschriften met kolommen voor datum, omschrijving en bedrag of af/bij, zoals die van ING, Rabobank, ABN AMRO en de Volksbank. Formaten als 1.250,50 en DD-MM-JJJJ worden herkend. Vinden we de kolommen niet, dan zeggen we dat in plaats van te gokken.",
        },
        {
          q: "Kan het gescande afschriften lezen?",
          a: "Nog niet. SaldoProof leest pdf’s die je uit internetbankieren downloadt en die een tekstlaag hebben. Een scan of foto bevat alleen pixels, en dan weigeren we het bestand liever dan te gokken.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "bankafschrift-pdf-naar-excel",
      name: "Bankafschrift van pdf naar Excel",
      title: "Bankafschrift pdf naar Excel omzetten, geverifieerd | SaldoProof",
      description:
        "Zet een bankafschrift van pdf om naar Excel met echte getallen en datums, en een bewijs dat elke regel klopt. Gratis te proberen, er wordt niets opgeslagen.",
      eyebrow: "Pdf naar Excel",
      h1: "Bankafschrift van pdf naar Excel, met bewijs dat de cijfers kloppen",
      lead: "De meeste pdf-naar-Excel-tools kopiëren wat ze zien en laten het zoeken naar fouten aan jou over. SaldoProof bouwt de transacties uit je afschrift opnieuw op en bewijst ze: elk lopend saldo wordt gecontroleerd tegen de regel erboven, en het hele afschrift moet tot op de cent sluiten.",
      sections: [
        {
          h: "Waarom kopiëren en plakken en gewone converters tekortschieten",
          p: [
            "Bankafschriften zijn gemaakt om te printen, niet om te analyseren. Kolommen verschuiven per pagina, omschrijvingen lopen over twee regels en bedragen staan er als 1.250,50 of -1.250,50. Gewone pdf-converters lezen de pagina in leesvolgorde, waardoor een afschrijving in de bij-kolom kan belanden of een afgebroken omschrijving een eigen transactie wordt.",
            "Het resultaat lijkt op een spreadsheet, maar niemand kan zeggen of het compleet is. Voor een aansluiting, controle of hypotheekaanvraag is dat niet genoeg.",
          ],
        },
        {
          h: "Dit zit er in het Excel-bestand",
          p: ["De XLSX-export is gemaakt voor boekhoudwerk, niet alleen om te lezen:"],
          list: [
            "Echte getallen en datums, zodat SOM, filters en draaitabellen direct werken",
            "Aparte kolommen voor af, bij en lopend saldo",
            "Omschrijvingen die de bank over meerdere regels verdeelt, worden correct samengevoegd",
            "Een verificatieblad met beginsaldo, totalen, eindsaldo en de uitkomst van de controle",
          ],
        },
        {
          h: "Zo werkt het bewijs",
          p: [
            "SaldoProof leest elk woord op de pagina met coördinaten en verankert de kolommen aan de kopregel: bedragen aan hun rechterrand, tekst aan de linkerrand. Daarna wordt nagerekend. Drukt het afschrift een saldo per regel af, dan moet elke regel gelijk zijn aan het vorige saldo plus of min het bedrag. Tot slot moet beginsaldo + bij − af gelijk zijn aan het eindsaldo.",
            "Klopt er iets niet, dan zie je precies welke regel de keten breekt en waarom, bijvoorbeeld een teken in de verkeerde kolom of twee omgedraaide cijfers.",
          ],
        },
      ],
      steps: {
        h: "In vier stappen van pdf naar Excel",
        items: [
          "Download het afschrift als pdf uit je internetbankieren (niet scannen of fotograferen).",
          "Sleep de pdf in SaldoProof op de homepage.",
          "Lees het verificatierapport: groen betekent dat elk saldo bewezen is.",
          "Download het Excel-bestand (XLSX) of de CSV.",
        ],
      },
      faq: [
        {
          q: "Kan ik afschriften met meerdere pagina’s omzetten?",
          a: "Ja. Afschriften tot 60 pagina’s en 4,4 MB worden ondersteund, en saldi die van pagina naar pagina worden overgedragen, worden herkend. Het bewijs dekt alle regels; de gratis versie exporteert de eerste 10, Pro exporteert ze allemaal.",
        },
        {
          q: "Herkent Excel de bedragen als getallen?",
          a: "Ja. Het XLSX-bestand slaat bedragen op als getallen en datums als datums, ongeacht de taalinstellingen van Excel.",
        },
        {
          q: "Wat als de opmaak van mijn bank niet wordt herkend?",
          a: "Dan krijg je een duidelijke melding in plaats van een half kloppende spreadsheet. Laat via de contactpagina weten om welke bank het gaat, dan kijken we naar ondersteuning.",
        },
      ],
    },
    {
      key: "csv",
      slug: "bankafschrift-pdf-naar-csv",
      name: "Bankafschrift van pdf naar CSV",
      title: "Bankafschrift pdf naar CSV, klaar voor import | SaldoProof",
      description:
        "Zet bankafschriften in pdf om naar een schone CSV voor je boekhoudpakket of spreadsheet. Elk saldo tot op de cent gecontroleerd, niets wordt opgeslagen.",
      eyebrow: "Pdf naar CSV",
      h1: "Bankafschrift van pdf naar CSV, klaar om te importeren",
      lead: "CSV is het formaat dat boekhoudpakketten, scripts en rapportagetools verwachten. SaldoProof haalt de transacties uit je afschrift naar een schoon, consistent CSV-bestand en bewijst dat de gegevens overeenkomen met de saldi van de bank, voordat je ook maar één regel importeert.",
      sections: [
        {
          h: "Een CSV die je niet hoeft op te schonen",
          p: [
            "Elke regel is één transactie: boekdatum, valutadatum als de bank die vermeldt, omschrijving, referentie, af, bij en lopend saldo. Afgebroken omschrijvingen worden samengevoegd, paginakoppen en overgedragen saldi verwijderd, en bedragen worden genormaliseerd vanuit notaties als 1.250,50 of -1.250,50.",
          ],
          list: [
            "Puntkomma als scheidingsteken en decimale komma, zoals Nederlandse Excel verwacht",
            "Dezelfde kolommen, welke bank het ook is",
            "UTF-8, zodat ë en é de import overleven",
          ],
        },
        {
          h: "Waarom je gegevens vóór de import controleert",
          p: [
            "Staan de transacties eenmaal in de boekhouding, dan is een ontbrekende regel of een omgedraaid teken duur om te vinden. SaldoProof keurt geen CSV goed die niet aansluit op begin- en eindsaldo, en wijst precies de regel aan die de keten breekt.",
          ],
        },
        {
          h: "CSV of Excel?",
          p: [
            "Kies CSV voor import in een boekhoudpakket, database of script. Kies XLSX als iemand met de cijfers verder werkt, of als je het verificatieblad als onderbouwing wilt bewaren.",
          ],
        },
      ],
      steps: {
        h: "Van pdf naar CSV",
        items: [
          "Download het originele afschrift als pdf uit je internetbankieren.",
          "Sleep het in SaldoProof en wacht op het bewijs (meestal enkele seconden).",
          "Controleer dat het rapport Tot op de cent geverifieerd toont.",
          "Download de CSV en importeer die waar je hem nodig hebt.",
        ],
      },
      faq: [
        {
          q: "Welk scheidingsteken gebruikt de CSV?",
          a: "Een puntkomma met decimale komma, zoals Nederlandse Excel en de meeste Europese boekhoudpakketten verwachten.",
        },
        {
          q: "Worden rekeningen in vreemde valuta ondersteund?",
          a: "Ja. EUR, USD, GBP, CHF, PLN, de Scandinavische kronen en andere valuta worden herkend; de valuta wordt van het afschrift of uit het IBAN gelezen.",
        },
        {
          q: "Is er een API?",
          a: "De verificatie-engine draait achter een eenvoudig HTTP-endpoint. Wil je veel afschriften automatisch verwerken, neem dan contact op via de contactpagina.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "boekhouders-en-accountants",
      name: "Voor boekhouders en accountants",
      title: "Bankafschriften naar Excel voor boekhouders | SaldoProof",
      description:
        "Stop met het overtypen van bankafschriften van klanten. SaldoProof zet pdf om naar Excel en CSV en bewijst elk saldo, zodat je aansluiting onderbouwd is.",
      eyebrow: "Voor administratiekantoren",
      h1: "Bankafschriften naar Excel, gemaakt voor boekhouders en accountants",
      lead: "Klanten sturen pdf’s. Je pakket heeft transacties nodig. SaldoProof dicht dat gat met een uitlezing die je kunt controleren: elk bedrag deterministisch gelezen, elk saldo bewezen, en een verificatieblad voor in het dossier.",
      sections: [
        {
          h: "Veelvoorkomende situaties",
          list: [
            "Jaarafsluiting terwijl de klant alleen pdf-afschriften heeft van een rekening zonder bankkoppeling",
            "Achterstallige administratie van een nieuwe klant",
            "Rekeningen bij buitenlandse banken die je pakket niet kan ophalen",
            "Controle en due diligence, als je volledigheid moet aantonen",
          ],
          p: [],
        },
        {
          h: "Onderbouwd, niet alleen omgezet",
          p: [
            "Elke Excel-export bevat een verificatieblad: beginsaldo, totaal bij, totaal af, berekend en vermeld eindsaldo, en het verschil (nul als alles klopt). Voeg het toe aan het dossier en de aansluiting onderbouwt zichzelf.",
            "Sluit een afschrift niet, dan meldt SaldoProof dat en wijst het de regel aan. Vaak is dat het eerste teken van een ontbrekende pagina of een bewerkte pdf.",
          ],
        },
        {
          h: "Privacy die je klanten accepteren",
          p: [
            "Afschriften worden in het geheugen verwerkt en direct verwijderd. Er wordt niets opgeslagen, gelogd of gebruikt om modellen te trainen, en je hebt geen account nodig. Dat is eenvoudig uit te leggen aan de klant en in je verwerkingsregister onder de AVG.",
          ],
        },
      ],
      steps: {
        h: "Abonnementen voor kantoren",
        items: [
          "Gratis: volledige verificatie van elk afschrift en export van 10 regels, zonder account.",
          "Pro, € 29 per maand: onbeperkt regels, volledige CSV- en XLSX-export en afwijkingsrapport per regel.",
          "Kantoor, € 99 per maand: alles uit Pro met 5 gebruikers, voorrang bij nieuwe bankopmaken en factuur met EU-btw.",
        ],
      },
      faq: [
        {
          q: "Kan het hele kantoor één abonnement gebruiken?",
          a: "Het Kantoor-abonnement heeft 5 gebruikers. De licentiesleutel activeer je in elke browser die hem gebruikt.",
        },
        {
          q: "Vervangt dit MT940 of CAMT.053?",
          a: "Nee. Gebruik MT940, CAMT.053 of een bankkoppeling als die beschikbaar is. SaldoProof is voor als je alleen een pdf hebt, en om te bewijzen dat pdf en spreadsheet hetzelfde zeggen.",
        },
        {
          q: "Sluiten jullie een verwerkersovereenkomst?",
          a: "Omdat er geen afschriftgegevens worden opgeslagen, is er nauwelijks verwerking. Neem contact op als je kantoor een verwerkersovereenkomst nodig heeft.",
        },
      ],
    },
    {
      key: "check",
      slug: "bankafschrift-controleren",
      name: "Bankafschrift controleren",
      title: "Bankafschrift controleren: klopt het of is het bewerkt? | SaldoProof",
      description:
        "Controleer of een bankafschrift in pdf sluit: SaldoProof bewijst elk lopend saldo en markeert de regel waar een bedrag verkeerd gelezen of gewijzigd is.",
      eyebrow: "Controle",
      h1: "Controleer of een bankafschrift sluit",
      lead: "Een bankafschrift is een gesloten systeem: beginsaldo plus alle transacties moet het eindsaldo opleveren. SaldoProof test precies dat, regel voor regel, en laat zien waar het afschrift niet meer sluit.",
      sections: [
        {
          h: "Wat de controle opspoort",
          list: [
            "Een gewijzigd bedrag zonder dat de saldi zijn aangepast",
            "Omgedraaide cijfers, bijvoorbeeld 1.520 in plaats van 1.250 (het verschil is deelbaar door 9)",
            "Een teken in de verkeerde kolom: een afschrijving die als bijschrijving staat",
            "Ontbrekende regels of een ontbrekende pagina tussen twee saldi",
            "Een IBAN met een ongeldig controlegetal",
          ],
          p: [],
        },
        {
          h: "Wat het niet kan bewijzen",
          p: [
            "SaldoProof controleert of het afschrift rekenkundig consistent is. Wie elk saldo perfect herberekent, kan een consistente vervalsing maken. Bij beslissingen die van de echtheid afhangen, zoals verhuur of een lening, vraag je het afschrift daarom ook rechtstreeks bij de bank op.",
            "Zo gebruikt is de controle een snel eerste filter: de meeste bewerkte pdf’s zijn op één plek gewijzigd, en één plek is genoeg om de keten te breken.",
          ],
        },
        {
          h: "Probeer het met een gemanipuleerd voorbeeld",
          p: [
            "Op de homepage kun je een fictief afschrift laden waarin één cijfer is gewijzigd. SaldoProof markeert precies die regel, toont het verwachte saldo en het verschil, en legt de waarschijnlijke oorzaak uit.",
          ],
        },
      ],
      faq: [
        {
          q: "Wie gebruikt dit?",
          a: "Boekhouders en accountants, verhuurders en kredietverstrekkers die afschriften als pdf ontvangen, en financiële teams die afschriften controleren vóór import.",
        },
        {
          q: "Is de controle gratis?",
          a: "Ja. Het volledige saldobewijs is gratis voor elk afschrift, zonder account.",
        },
        {
          q: "Wordt het afschrift na de controle bewaard?",
          a: "Nee. Het wordt in het geheugen verwerkt en verwijderd zodra het resultaat is verstuurd.",
        },
      ],
    },
    {
      key: "software",
      slug: "bankafschrift-importeren-exact-moneybird",
      name: "Importeren in Exact, Moneybird en e-Boekhouden",
      title: "Pdf-bankafschrift importeren in Exact of Moneybird | SaldoProof",
      description:
        "Geen bankkoppeling of MT940? Zet het pdf-afschrift om naar een gecontroleerde CSV en importeer het in Exact Online, Moneybird, e-Boekhouden.nl of Twinfield.",
      eyebrow: "Importeren in de boekhouding",
      h1: "Pdf-bankafschriften importeren in Exact, Moneybird en e-Boekhouden",
      lead: "Als een rekening geen bankkoppeling heeft, of je transacties van vóór de koppeling nodig hebt, is de pdf alles wat je hebt. SaldoProof maakt er een gecontroleerd CSV-bestand van dat je met de importfunctie voor bankafschriften van je boekhoudpakket kunt inlezen.",
      sections: [
        {
          h: "Zo past het in je werk",
          p: [
            "SaldoProof maakt geen verbinding met je boekhoudpakket en hoeft dat ook niet. Veel pakketten, zoals Exact Online, Moneybird, e-Boekhouden.nl en Twinfield, kunnen banktransacties inlezen uit een bestand met datum, omschrijving en bedrag, meestal met vrij te koppelen kolommen. SaldoProof maakt dat bestand, gecontroleerd tegen de saldi van het afschrift.",
          ],
        },
        {
          h: "Tips voor een schone import",
          list: [
            "Controleer welk datumformaat het pakket verwacht en koppel de datumkolom daarop",
            "Gebruik één bedragkolom met teken of aparte kolommen voor af en bij, afhankelijk van wat de import vraagt",
            "Importeer één periode tegelijk en vergelijk het eindsaldo met het verificatieblad",
            "Bewaar het XLSX-bestand met het verificatieblad als onderbouwing",
          ],
          p: [],
        },
      ],
      steps: {
        h: "Van pdf naar de boekhouding",
        items: [
          "Zet het afschrift om in SaldoProof en controleer dat het geverifieerd is.",
          "Download het CSV-bestand.",
          "Open de import van bankafschriften of banktransacties in je pakket en kies het bestand.",
          "Koppel datum, omschrijving en bedrag, en controleer na de import het eindsaldo.",
        ],
      },
      faq: [
        {
          q: "Heeft SaldoProof een directe koppeling met Exact of Moneybird?",
          a: "Nee. Je downloadt een CSV- of XLSX-bestand en gebruikt de import van je pakket. Zo geef je geen derde partij toegang tot je boekhouding.",
        },
        {
          q: "Maakt SaldoProof MT940- of CAMT.053-bestanden?",
          a: "Nee, SaldoProof exporteert CSV en XLSX. Accepteert je pakket alleen MT940 of CAMT.053, laat ons dan weten welk formaat je nodig hebt.",
        },
      ],
    },
    {
      key: "bank-ing",
      slug: "ing-bankafschrift-naar-excel",
      name: "ING: bankafschrift naar Excel",
      title: "ING-bankafschrift van pdf naar Excel en CSV | SaldoProof",
      description:
        "Zet ING-bankafschriften (pdf) om naar Excel en CSV voor je boekhouding. Elk saldo tot op de cent gecontroleerd, er wordt niets opgeslagen.",
      eyebrow: "ING",
      h1: "ING-bankafschrift van pdf naar Excel",
      lead: "Heb je de transacties van een ING-afschrift nodig in Excel of je boekhouding, bijvoorbeeld voor de jaarafsluiting of een rekening zonder koppeling? SaldoProof leest de pdf uit Mijn ING, bouwt de transacties op en bewijst dat de saldi kloppen.",
      sections: [
        {
          h: "Zo krijg je het afschrift als pdf",
          p: [
            "Log in bij Mijn ING of ING Zakelijk, kies de rekening en zoek de afschriften, meestal bij de documenten of het overzicht van bij- en afschrijvingen. Download het afschrift voor de periode die je nodig hebt als pdf. Gebruik het originele bestand: een gescand of gefotografeerd afschrift heeft geen tekstlaag en kan niet worden gelezen.",
          ],
        },
        {
          h: "Wat SaldoProof met het afschrift doet",
          p: [
            "De engine vindt de kolommen voor datum, omschrijving, af en bij of bedrag, en saldo, waar ze ook op de pagina staan. Bedragen in Nederlandse notatie zoals 12.450,00 en datums zoals 15-10-2026 worden correct gelezen.",
            "Drukt het afschrift een saldo per regel af, dan wordt elke regel bewezen. Staat er alleen een begin- en eindsaldo op, dan wordt het totaal bewezen: beginsaldo + bij − af = eindsaldo.",
          ],
        },
        {
          h: "Toepassingen",
          list: [
            "Jaarafsluiting en aansluiting van de bankrekening",
            "Achterstallige periode alsnog verwerken",
            "Onderbouwing voor bank, accountant of Belastingdienst",
            "Begroting en analyse in Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Is SaldoProof verbonden aan ING?",
          a: "Nee. SaldoProof is een onafhankelijke tool die het afschrift leest dat je zelf hebt gedownload. ING is een merk van ING Groep N.V.",
        },
        {
          q: "Wat als mijn afschrift niet wordt gelezen?",
          a: "Banken passen hun opmaak soms aan. Krijg je een melding dat de kolommen niet zijn gevonden, laat het ons weten via de contactpagina, dan geven we die opmaak voorrang.",
        },
        {
          q: "Werkt het ook voor zakelijke rekeningen?",
          a: "Ja. Zowel privé- als zakelijke rekeningen werken, zolang de pdf digitaal uit het internetbankieren komt.",
        },
      ],
    },
    {
      key: "bank-rabobank",
      slug: "rabobank-bankafschrift-naar-excel",
      name: "Rabobank: bankafschrift naar Excel",
      title: "Rabobank-bankafschrift van pdf naar Excel en CSV | SaldoProof",
      description:
        "Zet Rabobank-afschriften in pdf om naar Excel en CSV met een saldobewijs tot op de cent. Voor administratiekantoren, ondernemers en particulieren.",
      eyebrow: "Rabobank",
      h1: "Rabobank-bankafschrift van pdf naar Excel",
      lead: "Rabobank-afschriften download je als pdf uit Rabo Online Bankieren. SaldoProof zet ze om naar Excel en CSV en controleert dat elke transactie en elk saldo klopt, zodat je de cijfers met een gerust hart gebruikt in je boekhouding en aansluiting.",
      sections: [
        {
          h: "Download de pdf uit Online Bankieren",
          p: [
            "Log in bij Rabo Online Bankieren, open de rekening en zoek de afschriften of documenten. Download de periode die je nodig hebt als pdf en gebruik het bestand zoals het is. Een gescand afschrift heeft geen tekstlaag en kan niet worden gelezen.",
          ],
        },
        {
          h: "Gecontroleerd, niet alleen gekopieerd",
          p: [
            "SaldoProof verankert de kolommen aan de kopregel, zodat een afschrijving nooit naar de bij-kolom verschuift. Drukt het afschrift een saldo per regel af, dan wordt elke regel gecontroleerd tegen de regel erboven. Daarnaast moet beginsaldo + bij − af het eindsaldo opleveren, tot op de cent.",
            "Vindt de controle een afwijking, dan zie je om welke regel het gaat en wat de waarschijnlijke oorzaak is, bijvoorbeeld twee omgedraaide cijfers.",
          ],
        },
        {
          h: "Ook voor andere Nederlandse banken",
          p: [
            "Veel Nederlandse banken, zoals ABN AMRO, ASN Bank, SNS en Triodos, gebruiken een vergelijkbare opmaak met datum, omschrijving, bedrag en saldo. Krijg je toch een melding dat de kolommen niet zijn gevonden, laat het ons weten, dan kijken we ernaar.",
          ],
        },
      ],
      faq: [
        {
          q: "Is SaldoProof verbonden aan de Rabobank?",
          a: "Nee. SaldoProof is een onafhankelijke tool die het afschrift leest dat je zelf hebt gedownload. Rabobank is een merk van Coöperatieve Rabobank U.A.",
        },
        {
          q: "Hoeveel maanden kan ik tegelijk omzetten?",
          a: "Eén pdf van maximaal 60 pagina’s en 4,4 MB per keer. Langere periodes zet je om als meerdere bestanden.",
        },
        {
          q: "Wordt het afschrift opgeslagen?",
          a: "Nee. Het wordt in het geheugen verwerkt en verwijderd zodra het resultaat is verstuurd.",
        },
      ],
    },
  ],
};
