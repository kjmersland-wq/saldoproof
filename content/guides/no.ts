import type { LocaleGuides } from "./types";

export const no: LocaleGuides = {
  ui: {
    hub: {
      slug: "guider",
      name: "Guider",
      title: "Guider: kontoutskrift til Excel, CSV og regnskap | SaldoProof",
      description:
        "Guider for regnskapsførere og økonomiansvarlige: kontoutskrift fra PDF til Excel og CSV, import i regnskapssystemet, og kontroll av saldoer.",
      h1: "Guider: kontoutskrifter, Excel og verifiserte tall",
      lead: "Praktiske guider for regnskapsførere, bokførere og økonomiavdelinger som trenger transaksjonene fra en kontoutskrift i et regneark eller et regnskapssystem, uten å taste av og uten å gjette.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Guider",
      cta: "Konverter en kontoutskrift gratis",
      ctaSecondary: "Slik fungerer verifiseringen",
      ctaNote: "Ingen konto nødvendig. PDF-en behandles i minnet og lagres aldri.",
      faqTitle: "Ofte stilte spørsmål",
      related: "Flere guider",
      checkLink: "Sjekk om en kontoutskrift stemmer",
      accountantsLink: "Slik bruker regnskapsførere SaldoProof",
      proofTitle: "SaldoProof-kontrollen",
      proofBody:
        "Hver løpende saldo må følge av raden over, og hele utskriften må gå opp: inngående saldo + innskudd − uttak = utgående saldo, på øret. Blir ett tall lest feil, markeres raden.",
      bottomTitle: "Prøv med din egen kontoutskrift",
      bottomBody:
        "Slipp en PDF og se saldobeviset på sekunder. Verifiseringen er gratis, og de første 10 radene kan lastes ned gratis som CSV eller Excel.",
    },
    homeFaq: {
      title: "Ofte stilte spørsmål",
      items: [
        {
          q: "Hvordan gjør jeg om en kontoutskrift fra PDF til Excel?",
          a: "Last ned kontoutskriften som PDF fra nettbanken og slipp den i SaldoProof. Motoren bygger opp kontoutskriften rad for rad, beviser hver saldo og lar deg laste ned en XLSX-fil med ekte tall og datoer, pluss et eget verifiseringsark.",
          link: { to: "excel", label: "Se hva Excel-filen inneholder" },
        },
        {
          q: "Kan jeg verifisere flere måneder samtidig?",
          a: "Ja. Velg eller slipp alle PDF-ene samtidig, inntil 24. SaldoProof beviser hver utskrift for seg og deretter kjeden mellom dem: hver utgående saldo må være lik neste inngående saldo på øret, uten manglende dager og med samme konto hele veien. En utskrift som mangler eller er endret, vises nøyaktig der kjeden brytes. Kjedebeviset er gratis.",
        },
        {
          q: "Er SaldoProof gratis?",
          a: "Verifiseringen er gratis og krever ingen konto: du får hele saldobeviset for alle rader og kan eksportere de første 10 radene som CSV eller XLSX. Pro (29 € per måned) gir ubegrenset antall rader og full eksport. Firma (99 € per måned) gir 5 brukere for regnskapsbyråer.",
        },
        {
          q: "Lagres kontoutskriftene mine?",
          a: "Nei. PDF-filene behandles i minnet og forkastes så snart svaret er sendt. Ingenting skrives til disk, logges eller brukes til å trene modeller.",
          link: { to: "privacy", label: "Les personvernerklæringen" },
        },
        {
          q: "Bruker SaldoProof KI eller OCR?",
          a: "Nei. Utlesingen er deterministisk: hvert tall leses fra PDF-ens tekstlag ut fra den nøyaktige plasseringen på siden. Samme PDF gir alltid samme resultat, og saldobeviset viser om det stemmer.",
        },
        {
          q: "Hvilke banker støttes?",
          a: "SaldoProof leser digitale kontoutskrifter med kolonner for dato, forklaring og beløp eller ut/inn, slik norske banker som DNB, SpareBank 1, Nordea og Handelsbanken bruker. Formater som 1 250,50 og DD.MM.ÅÅÅÅ håndteres. Finner vi ikke kolonnene, sier vi fra i stedet for å gjette.",
          link: { to: "contact", label: "Spør om oppsettet til banken din" },
        },
        {
          q: "Kan den lese skannede kontoutskrifter?",
          a: "Ikke ennå. SaldoProof leser PDF-er lastet ned fra nettbanken, som har et tekstlag. En skanning eller et bilde inneholder bare piksler, og da avviser vi heller filen enn å gjette.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "kontoutskrift-til-excel",
      name: "Kontoutskrift fra PDF til Excel",
      title: "Kontoutskrift fra PDF til Excel – kontrollert på øret | SaldoProof",
      description:
        "Gjør om kontoutskriften fra PDF til Excel med ekte tall og datoer, og et saldobevis som viser at hver rad stemmer. Gratis å prøve, ingenting lagres.",
      eyebrow: "PDF til Excel",
      h1: "Kontoutskrift fra PDF til Excel, med bevis på at tallene stemmer",
      lead: "De fleste PDF-til-Excel-verktøy kopierer det de ser og lar deg finne feilene selv. SaldoProof bygger opp transaksjonene fra kontoutskriften og beviser dem: hver løpende saldo kontrolleres mot raden over, og hele utskriften må gå opp på øret.",
      sections: [
        {
          h: "Hvorfor kopier-og-lim og vanlige konverterere bommer",
          p: [
            "Kontoutskrifter er laget for å skrives ut, ikke for å analyseres. Kolonnene flytter seg mellom sidene, forklaringer brytes over to linjer, og beløp skrives som 1 250,50 eller 1.250,50-. Vanlige PDF-konverterere leser siden i leserekkefølge, så et uttak kan havne i innskuddskolonnen, eller en ombrutt linje blir en egen transaksjon.",
            "Resultatet ser ut som et regneark, men ingen kan si om det er komplett. Til avstemming, revisjon eller en lånesøknad holder ikke det.",
          ],
        },
        {
          h: "Dette får du i Excel-filen",
          p: ["XLSX-eksporten er laget for regnskapsarbeid, ikke bare for å lese:"],
          list: [
            "Ekte tall og datoer, så SUMMER, filtre og pivottabeller virker med en gang",
            "Egne kolonner for ut av konto, inn på konto og løpende saldo",
            "Forklaringer som banken bryter over flere linjer, slås riktig sammen",
            "Et verifiseringsark med inngående saldo, summer, utgående saldo og resultatet av kontrollen",
          ],
        },
        {
          h: "Slik fungerer beviset",
          p: [
            "SaldoProof leser hvert ord på siden med koordinater og forankrer kolonnene i overskriftsraden: beløp etter høyrekanten, tekst etter venstrekanten. Deretter kontrolleres regnestykket. Har utskriften saldo per linje, må hver rad være lik forrige saldo pluss eller minus beløpet. Til slutt må inngående saldo + innskudd − uttak være lik utgående saldo.",
            "Går noe ikke opp, ser du nøyaktig hvilken rad som bryter kjeden og hvorfor, for eksempel et fortegn i feil kolonne eller to sifre som har byttet plass.",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til Excel i fire steg",
        items: [
          "Last ned kontoutskriften som PDF fra nettbanken (ikke skann eller ta bilde av den).",
          "Slipp PDF-en i SaldoProof på forsiden.",
          "Les verifiseringsrapporten: grønt betyr at hver saldo er bevist.",
          "Last ned Excel-filen (XLSX) eller CSV.",
        ],
      },
      faq: [
        {
          q: "Kan jeg konvertere kontoutskrifter med mange sider?",
          a: "Ja. Utskrifter på opptil 60 sider og 4,4 MB støttes, og saldo som overføres fra side til side gjenkjennes. Beviset dekker alle rader. Gratisversjonen eksporterer de første 10 radene, Pro eksporterer alle.",
        },
        {
          q: "Skjønner Excel at tallene er tall?",
          a: "Ja. XLSX-filen lagrer beløp som tall og datoer som datoer, så du kan regne med dem med en gang, uansett språkinnstillinger i Excel.",
        },
        {
          q: "Hva om oppsettet til banken min ikke gjenkjennes?",
          a: "Da får du en tydelig melding i stedet for et halvveis riktig regneark. Si fra via kontaktsiden hvilken bank det gjelder, så ser vi på å støtte oppsettet.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "kontoutskrift-pdf-til-csv",
      name: "Kontoutskrift fra PDF til CSV",
      title: "Kontoutskrift fra PDF til CSV – klar for import | SaldoProof",
      description:
        "Gjør om kontoutskrifter i PDF til ryddig CSV for import i regnskapssystem eller regneark. Hver saldo kontrollert på øret, ingenting lagres.",
      eyebrow: "PDF til CSV",
      h1: "Kontoutskrift fra PDF til CSV, klar til import",
      lead: "CSV er formatet regnskapssystemer, skript og rapportverktøy vil ha. SaldoProof henter transaksjonene ut av kontoutskriften til en ryddig og konsistent CSV-fil, og beviser at tallene stemmer med bankens egne saldoer før du importerer en eneste rad.",
      sections: [
        {
          h: "En CSV-fil du slipper å rydde i",
          p: [
            "Hver rad er én transaksjon: dato, rentedato når banken oppgir den, forklaring, arkivreferanse, ut, inn og løpende saldo. Ombrutte forklaringer slås sammen, sidehoder og «overført fra forrige side» fjernes, og beløp normaliseres fra formater som 1.250,50- eller 1 250,50.",
          ],
          list: [
            "Norsk Excel-format: semikolon som skilletegn og desimalkomma",
            "Like kolonner uansett bank",
            "UTF-8, så æ, ø og å kommer trygt gjennom importen",
          ],
        },
        {
          h: "Derfor bør tallene kontrolleres før import",
          p: [
            "Når transaksjonene først ligger i regnskapet, er en manglende rad eller et snudd fortegn dyrt å finne. SaldoProof godkjenner ikke en CSV som ikke går opp mot inngående og utgående saldo, og peker på nøyaktig hvilken rad som bryter kjeden.",
          ],
        },
        {
          h: "CSV eller Excel?",
          p: [
            "Velg CSV til import i regnskapsprogram, databaser og skript. Velg XLSX når en person skal jobbe videre med tallene, eller når du vil ha verifiseringsarket med som dokumentasjon.",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til CSV",
        items: [
          "Last ned den originale kontoutskriften som PDF fra nettbanken.",
          "Slipp den i SaldoProof og vent på beviset (vanligvis noen få sekunder).",
          "Sjekk at rapporten sier Matematisk verifisert.",
          "Last ned CSV-filen og importer den der du trenger den.",
        ],
      },
      faq: [
        {
          q: "Hvilket skilletegn bruker CSV-filen?",
          a: "Semikolon og desimalkomma, slik norsk Excel forventer. Noen regnskapssystemer krever et annet oppsett, så sjekk hva systemet ditt godtar før du importerer.",
        },
        {
          q: "Kan jeg konvertere kontoer i utenlandsk valuta?",
          a: "Ja. NOK, SEK, DKK, EUR, PLN, GBP, USD og flere gjenkjennes, og valutaen leses fra utskriften eller IBAN-en.",
        },
        {
          q: "Finnes det et API?",
          a: "Verifiseringsmotoren ligger bak et enkelt HTTP-endepunkt. Vil du behandle mange utskrifter automatisk, ta kontakt via kontaktsiden.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "regnskapsforer",
      name: "For regnskapsførere og byråer",
      title: "Kontoutskrift til Excel for regnskapsførere | SaldoProof",
      description:
        "Slutt å taste av kundenes kontoutskrifter. SaldoProof gjør PDF om til Excel og CSV og beviser hver saldo, så avstemmingen er dokumentert.",
      eyebrow: "For regnskapsførere",
      h1: "Kontoutskrifter til Excel, laget for regnskapsførere",
      lead: "Kundene sender PDF. Systemet ditt trenger transaksjoner. SaldoProof tetter gapet med en utlesing du kan revidere: hvert tall lest deterministisk, hver saldo bevist, og et verifiseringsark du kan legge ved arbeidspapirene.",
      sections: [
        {
          h: "Typiske situasjoner",
          list: [
            "Årsoppgjør der kunden bare har PDF-utskrifter for en konto som ikke er koblet til bankintegrasjon",
            "Etterslep i bokføringen for en ny kunde",
            "Kontoer i utenlandske banker som regnskapssystemet ikke kan hente fra",
            "Due diligence og revisjon, der du må vise at tallene er komplette",
          ],
          p: [],
        },
        {
          h: "Dokumentert, ikke bare konvertert",
          p: [
            "Hver Excel-eksport har et verifiseringsark: inngående saldo, sum inn, sum ut, beregnet og oppgitt utgående saldo, og avviket (null når alt er verifisert). Legg det ved, så dokumenterer avstemmingen seg selv.",
            "Går en utskrift ikke opp, sier SaldoProof fra og peker på raden. Det er ofte første tegn på en manglende side eller en redigert PDF.",
          ],
        },
        {
          h: "Personvern kundene dine godtar",
          p: [
            "Utskriftene behandles i minnet og forkastes umiddelbart. Ingenting lagres, logges eller brukes til å trene modeller, og du trenger ingen konto. Det er enkelt å forklare både for kunden og i behandlingsprotokollen.",
          ],
        },
      ],
      steps: {
        h: "Planer for regnskapsbyråer",
        items: [
          "Gratis: full verifisering av alle utskrifter og eksport av 10 rader, uten konto.",
          "Pro, 29 € per måned: ubegrenset antall rader, full CSV- og XLSX-eksport og avviksrapport per rad.",
          "Firma, 99 € per måned: alt i Pro med 5 brukere, prioritert støtte for nye bankoppsett og faktura med EU-moms.",
        ],
      },
      faq: [
        {
          q: "Kan hele byrået bruke ett abonnement?",
          a: "Firmaplanen har 5 brukere. Lisensnøkkelen aktiveres i hver nettleser som skal bruke den.",
        },
        {
          q: "Erstatter dette bankintegrasjonen i regnskapssystemet?",
          a: "Nei. Bruk bankintegrasjon der den finnes. SaldoProof er for tilfellene der du bare har en PDF, og for å bevise at PDF-en og regnearket sier det samme.",
        },
        {
          q: "Hva med SAF-T?",
          a: "SAF-T er eksporten fra regnskapet til Skatteetaten og har ikke noe med bankens PDF å gjøre. SaldoProof hjelper deg å få transaksjonene riktig inn i regnskapet, så blir også SAF-T-filen riktig.",
        },
      ],
    },
    {
      key: "check",
      slug: "sjekk-kontoutskrift",
      name: "Sjekk om en kontoutskrift stemmer",
      title: "Sjekk om en kontoutskrift er riktig eller redigert | SaldoProof",
      description:
        "Kontroller om en kontoutskrift i PDF går opp: SaldoProof beviser hver løpende saldo og markerer raden der et beløp er feillest eller endret.",
      eyebrow: "Kontroll",
      h1: "Sjekk om en kontoutskrift går opp",
      lead: "En kontoutskrift er et lukket system: inngående saldo pluss alle transaksjoner må bli utgående saldo. SaldoProof tester nettopp det, rad for rad, og viser deg nøyaktig hvor utskriften slutter å gå opp.",
      sections: [
        {
          h: "Dette fanger kontrollen opp",
          list: [
            "Et beløp som er endret uten at saldoene er justert",
            "Sifre som har byttet plass, for eksempel 1 520 i stedet for 1 250 (differansen er delelig med 9)",
            "Et fortegn i feil kolonne: et uttak som står som innskudd",
            "Manglende rader eller en manglende side mellom to saldoer",
            "En IBAN med ugyldig kontrollsiffer",
          ],
          p: [],
        },
        {
          h: "Dette kan den ikke bevise",
          p: [
            "SaldoProof kontrollerer at utskriften er aritmetisk konsistent. Den som regner om hver eneste saldo perfekt, kan lage en konsistent forfalskning. Ved beslutninger som avhenger av ektheten, for eksempel utleie eller lån, bør du også be om utskriften direkte fra banken.",
            "Brukt slik er kontrollen et raskt første filter: de fleste redigerte PDF-er er endret på ett sted, og ett sted er nok til å bryte kjeden.",
          ],
        },
        {
          h: "Prøv med et manipulert eksempel",
          p: [
            "På forsiden kan du laste inn en fiktiv kontoutskrift der ett siffer er endret. SaldoProof markerer nøyaktig den raden, viser forventet saldo og differansen, og forklarer den sannsynlige årsaken.",
          ],
        },
      ],
      faq: [
        {
          q: "Hvem bruker dette?",
          a: "Regnskapsførere og revisorer, utleiere og långivere som får kontoutskrifter som PDF, og økonomiavdelinger som kontrollerer utskrifter før import.",
        },
        {
          q: "Er kontrollen gratis?",
          a: "Ja. Hele saldobeviset er gratis for alle utskrifter, uten konto.",
        },
        {
          q: "Blir utskriften lagret etter kontrollen?",
          a: "Nei. Den behandles i minnet og forkastes så snart resultatet er sendt.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "importer-kontoutskrift-tripletex-fiken",
      name: "Import i Tripletex, Fiken og PowerOffice",
      title: "Importere kontoutskrift i Tripletex og PowerOffice | SaldoProof",
      description:
        "Hvilke filer kan Tripletex og PowerOffice Go lese, og hva gjør du når du bare har kontoutskriften som PDF? Se hva som fungerer, og hva som ikke gjør det.",
      eyebrow: "Import i regnskap",
      h1: "Importere kontoutskrifter i Tripletex, Fiken og PowerOffice",
      lead: "Når en konto mangler bankintegrasjon, eller du trenger historikk fra før integrasjonen ble satt opp, er PDF-en kanskje alt du har. SaldoProof gjør den om til kontrollerte Excel- og CSV-filer. Her ser du hva systemene godtar, og når du heller bør hente en fil fra banken.",
      sections: [
        {
          h: "Slik ser filen fra SaldoProof ut",
          p: [
            "SaldoProof kobler seg ikke til regnskapssystemet. Du får en CSV- eller Excel-fil med kolonnene Date, Value date, Description, Reference, Debit, Credit, Balance og Row verified. CSV-en har semikolon, desimalkomma og datoer som DD.MM.ÅÅÅÅ.",
            "Trenger importen ett beløp med fortegn i stedet for egne kolonner for ut og inn? Åpne Excel-filen, legg til en kolonne med formelen =F2-E2 og kopier den nedover. Da blir inn positivt og ut negativt.",
          ],
        },
        {
          h: "Dette godtar systemene",
          p: [
            "Kontrollert i desember 2026. Formater endres, så sammenlign med systemets egen hjelpeside.",
          ],
          list: [
            "Tripletex: bankavstemmingen leser .csv- og .txt-filer i formatet til banken du velger, ikke Excel. CSV-en fra SaldoProof har et annet oppsett, så last ned filen fra nettbanken når du kan.",
            "PowerOffice Go: leser bare CAMT.053-filer fra banken. CSV og Excel kan ikke importeres som banktransaksjoner.",
            "Fiken og Visma eAccounting: vi har ikke bekreftet at de leser filen vår. Sjekk hjelpesidene deres, og prøv med en kort periode først.",
          ],
        },
        {
          h: "Når du bare har PDF-en",
          p: [],
          list: [
            "Spør banken om en CAMT.053- eller CSV-fil for perioden, også for avsluttede kontoer",
            "Finnes det ingen fil, bruk Excel-filen som kontrollert grunnlag når du fører transaksjonene",
            "Sammenlign utgående saldo i regnskapet med verifiseringsarket",
            "Ta vare på XLSX-filen med verifiseringsarket som dokumentasjon",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til regnskapet",
        items: [
          "Konverter utskriften i SaldoProof og sjekk at den er verifisert.",
          "Last ned Excel-filen.",
          "Tilpass kolonnene til importen systemet ditt har, eller bruk filen som grunnlag for føringen.",
          "Kontroller at utgående saldo stemmer etterpå.",
        ],
      },
      faq: [
        {
          q: "Har SaldoProof direkte integrasjon med Tripletex eller Fiken?",
          a: "Nei. Du laster ned en CSV- eller XLSX-fil. Da slipper du å gi tredjeparter tilgang til regnskapet.",
        },
        {
          q: "Lager SaldoProof CAMT.053-filer?",
          a: "Ja, med Pro og Firma, når alle saldoene stemmer. Filen er merket som laget fra PDF, så et system som krever filen direkte fra banken, kan avvise den. Vi har ikke testet den i norske regnskapssystemer. Begynn med en kort periode.",
        },
      ],
    },
    {
      key: "bank-dnb",
      slug: "dnb-kontoutskrift-til-excel",
      name: "DNB: kontoutskrift til Excel",
      title: "DNB kontoutskrift til Excel og CSV – verifisert | SaldoProof",
      description:
        "Gjør om kontoutskrifter fra DNB (PDF) til Excel og CSV for regnskapet. Hver saldo kontrolleres på øret, og ingenting lagres.",
      eyebrow: "DNB",
      h1: "DNB-kontoutskrift fra PDF til Excel",
      lead: "Trenger du transaksjonene fra en DNB-kontoutskrift i Excel eller regnskapet, for eksempel til årsoppgjør eller en konto uten integrasjon? SaldoProof leser PDF-en fra nettbanken, bygger opp transaksjonene og beviser at saldoene stemmer.",
      sections: [
        {
          h: "Slik får du kontoutskriften som PDF",
          p: [
            "Logg inn i DNBs nettbank for privat eller bedrift, velg kontoen og finn kontoutskriftene, gjerne under dokumenter eller arkiv. Last ned utskriften for perioden du trenger som PDF. Bruk originalfilen fra nettbanken: en skannet eller fotografert utskrift har ikke tekstlag og kan ikke leses.",
          ],
        },
        {
          h: "Hva SaldoProof gjør med utskriften",
          p: [
            "Motoren finner kolonnene for dato, forklaring, rentedato, ut av konto, inn på konto og saldo, uansett hvor de står på siden. Beløp i norsk format, som 12 450,00, og datoer som 15.10.2026 tolkes riktig.",
            "Har utskriften saldo på hver linje, bevises hver eneste rad. Har den bare inngående og utgående saldo, bevises totalen: inngående saldo + inn − ut = utgående saldo.",
          ],
        },
        {
          h: "Bruksområder",
          list: [
            "Årsoppgjør og avstemming av bankkonto",
            "Etterregistrering av bilag for en periode",
            "Dokumentasjon til bank, revisor eller Skatteetaten",
            "Budsjett og analyse i Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Er SaldoProof tilknyttet DNB?",
          a: "Nei. SaldoProof er et uavhengig verktøy som leser kontoutskriften du selv har lastet ned. DNB er et varemerke for DNB Bank ASA.",
        },
        {
          q: "Hva om DNB-utskriften min ikke blir lest?",
          a: "Bankene endrer oppsettet av og til. Får du beskjed om at kolonnene ikke ble funnet, send oss en melding via kontaktsiden, så prioriterer vi oppsettet.",
        },
        {
          q: "Kan jeg bruke det for bedriftskontoer?",
          a: "Ja. Både private kontoer og bedriftskontoer fungerer, så lenge PDF-en er lastet ned digitalt fra nettbanken.",
        },
      ],
    },
    {
      key: "bank-sparebank1",
      slug: "sparebank-1-kontoutskrift-til-excel",
      name: "SpareBank 1: kontoutskrift til Excel",
      title: "SpareBank 1 kontoutskrift til Excel og CSV | SaldoProof",
      description:
        "Gjør om kontoutskrifter fra SpareBank 1 i PDF til Excel og CSV, med saldobevis på øret. For regnskapsførere, bedrifter og privatpersoner.",
      eyebrow: "SpareBank 1",
      h1: "SpareBank 1-kontoutskrift fra PDF til Excel",
      lead: "Kontoutskriftene fra SpareBank 1-bankene kommer som PDF. SaldoProof gjør dem om til Excel og CSV og kontrollerer at hver transaksjon og saldo stemmer, slik at du kan bruke tallene trygt i regnskap og avstemming.",
      sections: [
        {
          h: "Hent PDF-en fra nettbanken",
          p: [
            "Logg inn i nettbanken til din SpareBank 1-bank, åpne kontoen og finn kontoutskrifter eller dokumenter. Last ned perioden du trenger som PDF, og bruk filen slik den er. En skannet utskrift har ikke tekstlag og kan ikke leses.",
          ],
        },
        {
          h: "Kontrollert, ikke bare kopiert",
          p: [
            "SaldoProof forankrer kolonnene i overskriftsraden, så et uttak aldri glir over i innskuddskolonnen. Har utskriften saldo per linje, kontrolleres hver rad mot raden over. I tillegg må inngående saldo + inn − ut bli utgående saldo, på øret.",
            "Finner kontrollen et avvik, ser du hvilken rad det gjelder og den sannsynlige årsaken, for eksempel to sifre som har byttet plass.",
          ],
        },
        {
          h: "For alle SpareBank 1-bankene",
          p: [
            "SpareBank 1 består av flere selvstendige banker, men kontoutskriftene følger stort sett samme oppsett. Det samme gjelder mange andre norske sparebanker. Får du likevel en melding om at kolonnene ikke ble funnet, si fra, så ser vi på det.",
          ],
        },
      ],
      faq: [
        {
          q: "Er SaldoProof tilknyttet SpareBank 1?",
          a: "Nei. SaldoProof er et uavhengig verktøy som leser kontoutskriften du selv har lastet ned. SpareBank 1 er et varemerke for SpareBank 1-alliansen.",
        },
        {
          q: "Hvor mange måneder kan jeg konvertere om gangen?",
          a: "Én PDF på opptil 60 sider og 4,4 MB om gangen. Lengre perioder kan konverteres som flere filer.",
        },
        {
          q: "Blir kontoutskriften lagret?",
          a: "Nei. Den behandles i minnet og forkastes så snart resultatet er sendt.",
        },
      ],
    },
  ],
};
