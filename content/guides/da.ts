import type { LocaleGuides } from "./types";

export const da: LocaleGuides = {
  ui: {
    hub: {
      slug: "vejledninger",
      name: "Vejledninger",
      title: "Vejledninger: kontoudtog til Excel, CSV og bogføring | SaldoProof",
      description:
        "Vejledninger til bogholdere, revisorer og økonomiansvarlige: kontoudtog fra PDF til Excel og CSV, import i e-conomic og Dinero, og kontrol af saldi.",
      h1: "Vejledninger: kontoudtog, Excel og verificerede tal",
      lead: "Praktiske vejledninger til bogholdere, revisorer og økonomiafdelinger, der skal have posteringerne fra et kontoudtog over i et regneark eller et bogføringsprogram, uden at taste dem ind og uden at gætte.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Vejledninger",
      cta: "Konvertér et kontoudtog gratis",
      ctaSecondary: "Sådan virker verificeringen",
      ctaNote: "Ingen konto nødvendig. PDF’en behandles i hukommelsen og gemmes aldrig.",
      faqTitle: "Ofte stillede spørgsmål",
      related: "Flere vejledninger",
      checkLink: "Tjek, om et kontoudtog stemmer",
      accountantsLink: "Sådan bruger bogholdere SaldoProof",
      proofTitle: "SaldoProof-kontrollen",
      proofBody:
        "Hver løbende saldo skal følge af rækken ovenover, og hele udtoget skal gå op: indgående saldo + indsat − hævet = udgående saldo, på øren. Bliver ét tal læst forkert, markeres rækken.",
      bottomTitle: "Prøv med dit eget kontoudtog",
      bottomBody:
        "Slip en PDF og se saldobeviset på få sekunder. Verificeringen er gratis, og de første 10 rækker kan downloades gratis som CSV eller Excel.",
    },
    homeFaq: {
      title: "Ofte stillede spørgsmål",
      items: [
        {
          q: "Hvordan laver jeg et kontoudtog fra PDF om til Excel?",
          a: "Hent kontoudtoget som PDF i netbanken og slip det i SaldoProof. Motoren genopbygger posteringerne række for række, beviser hver saldo og lader dig downloade en XLSX-fil med rigtige tal og datoer samt et separat verificeringsark.",
          link: { to: "excel", label: "Se, hvad Excel-filen indeholder" },
        },
        {
          q: "Kan jeg verificere flere måneder på én gang?",
          a: "Ja. Vælg eller slip alle PDF'erne på én gang, op til 24. SaldoProof beviser hvert kontoudtog for sig og derefter kæden mellem dem: hver udgående saldo skal være lig med næste indgående saldo på øret, uden manglende dage og med samme konto hele vejen. Et kontoudtog, der mangler eller er ændret, vises præcis dér, hvor kæden brydes. Kædebeviset er gratis.",
        },
        {
          q: "Er SaldoProof gratis?",
          a: "Verificeringen er gratis og kræver ingen konto: du får hele saldobeviset for alle rækker og kan eksportere de første 10 rækker som CSV eller XLSX. Pro (29 € pr. måned) giver ubegrænset antal rækker og fuld eksport. Bureau (99 € pr. måned) giver 5 brugere til bogføringsbureauer.",
        },
        {
          q: "Bliver mine kontoudtog gemt?",
          a: "Nej. PDF-filerne behandles i hukommelsen og kasseres, så snart svaret er sendt. Intet skrives til disk, logges eller bruges til at træne modeller.",
          link: { to: "privacy", label: "Læs privatlivspolitikken" },
        },
        {
          q: "Bruger SaldoProof AI eller OCR?",
          a: "Nej. Udlæsningen er deterministisk: hvert tal læses fra PDF’ens tekstlag ud fra sin nøjagtige placering på siden. Samme PDF giver altid samme resultat, og saldobeviset viser, om det stemmer.",
        },
        {
          q: "Hvilke banker understøttes?",
          a: "SaldoProof læser digitale kontoudtog med kolonner for dato, tekst og beløb eller indsat/hævet, som danske banker som Danske Bank, Nordea, Jyske Bank og Sydbank bruger. Formater som 1.250,50 og DD.MM.ÅÅÅÅ håndteres. Finder vi ikke kolonnerne, siger vi det i stedet for at gætte.",
          link: { to: "contact", label: "Spørg om din banks format" },
        },
        {
          q: "Kan den læse scannede kontoudtog?",
          a: "Ikke endnu. SaldoProof læser PDF’er hentet fra netbanken, som har et tekstlag. En scanning eller et foto indeholder kun pixels, og så afviser vi hellere filen end at gætte.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "kontoudtog-til-excel",
      name: "Kontoudtog fra PDF til Excel",
      title: "Kontoudtog fra PDF til Excel – kontrolleret på øren | SaldoProof",
      description:
        "Konvertér kontoudtog fra PDF til Excel med rigtige tal og datoer og et saldobevis, der viser, at hver række stemmer. Gratis at prøve, intet gemmes.",
      eyebrow: "PDF til Excel",
      h1: "Kontoudtog fra PDF til Excel, med bevis for at tallene stemmer",
      lead: "De fleste PDF-til-Excel-værktøjer kopierer det, de ser, og lader dig selv finde fejlene. SaldoProof genopbygger posteringerne fra kontoudtoget og beviser dem: hver løbende saldo kontrolleres mod rækken ovenover, og hele udtoget skal gå op på øren.",
      sections: [
        {
          h: "Derfor går det galt med kopier-indsæt og almindelige konvertere",
          p: [
            "Kontoudtog er lavet til at blive printet, ikke analyseret. Kolonner flytter sig mellem siderne, tekster brydes over to linjer, og beløb skrives som 1.250,50 eller -1.250,50. Almindelige PDF-konvertere læser siden i læserækkefølge, så et hævet beløb kan lande i den forkerte kolonne, eller en ombrudt tekst bliver til en selvstændig postering.",
            "Resultatet ligner et regneark, men ingen kan sige, om det er komplet. Til afstemning, revision eller en låneansøgning er det ikke godt nok.",
          ],
        },
        {
          h: "Det får du i Excel-filen",
          p: ["XLSX-eksporten er bygget til regnskabsarbejde, ikke kun til at læse:"],
          list: [
            "Rigtige tal og datoer, så SUM, filtre og pivottabeller virker med det samme",
            "Separate kolonner for hævet, indsat og løbende saldo",
            "Tekster, som banken bryder over flere linjer, sættes korrekt sammen",
            "Et verificeringsark med indgående saldo, summer, udgående saldo og resultatet af kontrollen",
          ],
        },
        {
          h: "Sådan virker beviset",
          p: [
            "SaldoProof læser hvert ord på siden med koordinater og forankrer kolonnerne i overskriftsrækken: beløb efter højrekanten, tekst efter venstrekanten. Derefter kontrolleres regnestykket. Har udtoget saldo pr. linje, skal hver række være lig med forrige saldo plus eller minus beløbet. Til sidst skal indgående saldo + indsat − hævet være lig med udgående saldo.",
            "Går noget ikke op, ser du præcis, hvilken række der bryder kæden og hvorfor, for eksempel et fortegn i forkert kolonne eller to cifre, der har byttet plads.",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til Excel i fire trin",
        items: [
          "Hent kontoudtoget som PDF i netbanken (scan eller fotografér det ikke).",
          "Slip PDF’en i SaldoProof på forsiden.",
          "Læs verificeringsrapporten: grøn betyder, at hver saldo er bevist.",
          "Download Excel-filen (XLSX) eller CSV.",
        ],
      },
      faq: [
        {
          q: "Kan jeg konvertere kontoudtog med mange sider?",
          a: "Ja. Udtog på op til 60 sider og 4,4 MB understøttes, og saldi, der overføres fra side til side, genkendes. Beviset dækker alle rækker. Gratisversionen eksporterer de første 10 rækker, Pro eksporterer dem alle.",
        },
        {
          q: "Forstår Excel, at tallene er tal?",
          a: "Ja. XLSX-filen gemmer beløb som tal og datoer som datoer, så du kan regne med dem med det samme, uanset sprogindstillinger i Excel.",
        },
        {
          q: "Hvad hvis min banks layout ikke genkendes?",
          a: "Så får du en tydelig besked i stedet for et halvt korrekt regneark. Skriv via kontaktsiden, hvilken bank det drejer sig om, så ser vi på at understøtte layoutet.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "kontoudtog-pdf-til-csv",
      name: "Kontoudtog fra PDF til CSV",
      title: "Kontoudtog fra PDF til CSV – klar til import | SaldoProof",
      description:
        "Konvertér kontoudtog i PDF til ren CSV til import i bogføringsprogram eller regneark. Hver saldo kontrolleret på øren, intet gemmes.",
      eyebrow: "PDF til CSV",
      h1: "Kontoudtog fra PDF til CSV, klar til import",
      lead: "CSV er det format, bogføringsprogrammer, scripts og rapportværktøjer vil have. SaldoProof trækker posteringerne ud af kontoudtoget til en ren og ensartet CSV-fil og beviser, at tallene stemmer med bankens egne saldi, før du importerer en eneste række.",
      sections: [
        {
          h: "En CSV-fil, du ikke skal rydde op i",
          p: [
            "Hver række er én postering: dato, rentedato når banken angiver den, tekst, bilag eller reference, hævet, indsat og løbende saldo. Ombrudte tekster sættes sammen, sidehoveder og overførte saldi fjernes, og beløb normaliseres fra formater som 1.250,50 eller -1.250,50.",
          ],
          list: [
            "Nordisk Excel-format: semikolon som skilletegn og decimalkomma",
            "Samme kolonner uanset bank",
            "UTF-8, så æ, ø og å klarer importen",
          ],
        },
        {
          h: "Derfor skal tallene kontrolleres før import",
          p: [
            "Når posteringerne først ligger i bogføringen, er en manglende række eller et vendt fortegn dyrt at finde. SaldoProof godkender ikke en CSV, der ikke stemmer med indgående og udgående saldo, og peger på præcis den række, der bryder kæden.",
          ],
        },
        {
          h: "CSV eller Excel?",
          p: [
            "Vælg CSV til import i bogføringsprogrammer, databaser og scripts. Vælg XLSX, når en person skal arbejde videre med tallene, eller når du vil have verificeringsarket med som dokumentation.",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til CSV",
        items: [
          "Hent det originale kontoudtog som PDF i netbanken.",
          "Slip det i SaldoProof og vent på beviset (som regel få sekunder).",
          "Tjek, at rapporten siger Verificeret på øren.",
          "Download CSV-filen og importér den, hvor du har brug for den.",
        ],
      },
      faq: [
        {
          q: "Hvilket skilletegn bruger CSV-filen?",
          a: "Semikolon og decimalkomma, som dansk Excel forventer. Nogle bogføringsprogrammer kræver en anden opsætning, så tjek, hvad dit program accepterer, før du importerer.",
        },
        {
          q: "Kan jeg konvertere konti i udenlandsk valuta?",
          a: "Ja. DKK, EUR, NOK, SEK, PLN, GBP, USD og flere genkendes, og valutaen læses fra udtoget eller IBAN-nummeret.",
        },
        {
          q: "Findes der et API?",
          a: "Verificeringsmotoren ligger bag et enkelt HTTP-endpoint. Vil du behandle mange udtog automatisk, så skriv via kontaktsiden.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "bogholder-revisor",
      name: "Til bogholdere og revisorer",
      title: "Kontoudtog til Excel for bogholdere og revisorer | SaldoProof",
      description:
        "Stop med at taste kundernes kontoudtog ind. SaldoProof laver PDF om til Excel og CSV og beviser hver saldo, så afstemningen er dokumenteret.",
      eyebrow: "Til bogholdere og revisorer",
      h1: "Kontoudtog til Excel, bygget til bogholdere og revisorer",
      lead: "Kunderne sender PDF. Dit system skal bruge posteringer. SaldoProof lukker hullet med en udlæsning, du kan revidere: hvert tal læst deterministisk, hver saldo bevist, og et verificeringsark, du kan lægge ved arbejdspapirerne.",
      sections: [
        {
          h: "Typiske situationer",
          list: [
            "Årsafslutning, hvor kunden kun har PDF-udtog for en konto uden bankintegration",
            "Bogføringsefterslæb hos en ny kunde",
            "Konti i udenlandske banker, som bogføringsprogrammet ikke kan hente fra",
            "Due diligence og revision, hvor du skal vise, at tallene er komplette",
          ],
          p: [],
        },
        {
          h: "Dokumenteret, ikke bare konverteret",
          p: [
            "Hver Excel-eksport har et verificeringsark: indgående saldo, sum indsat, sum hævet, beregnet og angivet udgående saldo, og differencen (nul når alt er verificeret). Vedlæg det, så dokumenterer afstemningen sig selv.",
            "Går et udtog ikke op, siger SaldoProof det og peger på rækken. Det er ofte det første tegn på en manglende side eller en redigeret PDF.",
          ],
        },
        {
          h: "Databeskyttelse, kunderne kan acceptere",
          p: [
            "Udtogene behandles i hukommelsen og kasseres med det samme. Intet gemmes, logges eller bruges til at træne modeller, og du skal ikke oprette en konto. Det er nemt at forklare både for kunden og i fortegnelsen over behandlingsaktiviteter.",
          ],
        },
      ],
      steps: {
        h: "Planer til bureauer",
        items: [
          "Gratis: fuld verificering af alle udtog og eksport af 10 rækker, uden konto.",
          "Pro, 29 € pr. måned: ubegrænset antal rækker, fuld CSV- og XLSX-eksport og afvigelsesrapport pr. række.",
          "Bureau, 99 € pr. måned: alt i Pro med 5 brugere, prioriteret support til nye banklayouts og faktura med EU-moms.",
        ],
      },
      faq: [
        {
          q: "Kan hele bureauet bruge ét abonnement?",
          a: "Bureau-planen har 5 brugere. Licensnøglen aktiveres i hver browser, der skal bruge den.",
        },
        {
          q: "Erstatter det bankintegrationen i bogføringsprogrammet?",
          a: "Nej. Brug bankintegration, hvor den findes. SaldoProof er til de tilfælde, hvor du kun har en PDF, og til at bevise, at PDF’en og regnearket siger det samme.",
        },
        {
          q: "Indgår I databehandleraftaler?",
          a: "Da ingen kontodata gemmes, er der meget lidt at behandle. Skriv til os, hvis bureauet har brug for en databehandleraftale.",
        },
      ],
    },
    {
      key: "check",
      slug: "tjek-kontoudtog",
      name: "Tjek om et kontoudtog stemmer",
      title: "Tjek om et kontoudtog er korrekt eller ændret | SaldoProof",
      description:
        "Tjek om et kontoudtog i PDF går op: SaldoProof beviser hver løbende saldo og markerer rækken, hvor et beløb er læst forkert eller ændret.",
      eyebrow: "Kontrol",
      h1: "Tjek om et kontoudtog går op",
      lead: "Et kontoudtog er et lukket system: indgående saldo plus alle posteringer skal give udgående saldo. SaldoProof tester netop det, række for række, og viser præcis, hvor udtoget holder op med at gå op.",
      sections: [
        {
          h: "Det fanger kontrollen",
          list: [
            "Et beløb, der er ændret, uden at saldiene er justeret",
            "Cifre, der har byttet plads, for eksempel 1.520 i stedet for 1.250 (differencen er delelig med 9)",
            "Et fortegn i forkert kolonne: et hævet beløb, der står som indsat",
            "Manglende rækker eller en manglende side mellem to saldi",
            "Et IBAN-nummer med ugyldigt kontrolciffer",
          ],
          p: [],
        },
        {
          h: "Det kan den ikke bevise",
          p: [
            "SaldoProof kontrollerer, at udtoget er aritmetisk konsistent. Den, der regner hver eneste saldo perfekt om, kan lave en konsistent forfalskning. Ved beslutninger, der afhænger af ægtheden, for eksempel udlejning eller lån, bør du også bede om udtoget direkte fra banken.",
            "Brugt sådan er kontrollen et hurtigt første filter: de fleste redigerede PDF’er er ændret ét sted, og ét sted er nok til at bryde kæden.",
          ],
        },
        {
          h: "Prøv med et manipuleret eksempel",
          p: [
            "På forsiden kan du indlæse et fiktivt kontoudtog, hvor ét ciffer er ændret. SaldoProof markerer præcis den række, viser den forventede saldo og differencen og forklarer den sandsynlige årsag.",
          ],
        },
      ],
      faq: [
        {
          q: "Hvem bruger det?",
          a: "Bogholdere og revisorer, udlejere og långivere, der modtager kontoudtog som PDF, og økonomiafdelinger, der kontrollerer udtog før import.",
        },
        {
          q: "Er kontrollen gratis?",
          a: "Ja. Hele saldobeviset er gratis for alle udtog, uden konto.",
        },
        {
          q: "Bliver udtoget gemt efter kontrollen?",
          a: "Nej. Det behandles i hukommelsen og kasseres, så snart resultatet er sendt.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "importer-kontoudtog-e-conomic-dinero",
      name: "Import i e-conomic, Dinero og Billy",
      title: "Importér kontoudtog fra PDF i e-conomic og Dinero | SaldoProof",
      description:
        "Har du kun kontoudtoget som PDF? Lav det om til en kontrolleret Excel- eller CSV-fil, og se hvilke kolonner e-conomic, Dinero og Billy skal bruge.",
      eyebrow: "Import i bogføringen",
      h1: "Importér kontoudtog fra PDF i e-conomic, Dinero og Billy",
      lead: "Når en konto mangler bankintegration, eller du skal bruge historik fra før integrationen blev sat op, er PDF’en måske alt, hvad du har. SaldoProof laver den om til kontrollerede Excel- og CSV-filer. Her ser du, hvad programmerne forventer, og hvad du skal tilpasse før importen.",
      sections: [
        {
          h: "Sådan ser filen fra SaldoProof ud",
          p: [
            "SaldoProof forbinder sig ikke til dit bogføringsprogram. Du får en CSV- eller Excel-fil med kolonnerne Date, Value date, Description, Reference, Debit, Credit, Balance og Row verified. CSV-filen har semikolon, decimalkomma og datoer som DD.MM.ÅÅÅÅ.",
            "e-conomic og Billy bruger én beløbskolonne i stedet for separate kolonner for hævet og indsat. Åbn Excel-filen, tilføj en kolonne med formlen =F2-E2, og kopiér den nedad. Så bliver indsat positivt og hævet negativt.",
          ],
        },
        {
          h: "Det forventer programmerne",
          p: [
            "Kontrolleret i december 2026. Formater ændrer sig, så sammenlign med programmets egen hjælpeside.",
          ],
          list: [
            "e-conomic: semikolonsepareret CSV med mindst dato, tekst og beløb. Du tilknytter kolonnerne i importen. På pc skal datoer have bindestreger, for eksempel 14-01-2026.",
            "Billy: CSV med mindst tre kolonner: Dato, Beskrivelse og Beløb.",
            "Dinero: bankfiler kræver Dinero Pro eller Total, og andre CSV-filer skal tilpasses Dineros skabelon.",
          ],
        },
        {
          h: "Tips til en ren import",
          p: [],
          list: [
            "Fjern kolonner, som importen ikke beder om, for eksempel Balance og Row verified",
            "Spring overskriftsrækken over, hvis programmet beder om det",
            "Start med en kort periode, og sammenlign udgående saldo med verificeringsarket",
            "Gem den oprindelige XLSX-fil med verificeringsarket som dokumentation",
          ],
        },
      ],
      steps: {
        h: "Fra PDF til bogføringen",
        items: [
          "Konvertér udtoget i SaldoProof og tjek, at det er verificeret.",
          "Download Excel-filen, og lav én kolonne med beløb og fortegn.",
          "Gem som semikolonsepareret CSV, og vælg filen i programmets bankimport.",
          "Tilknyt dato, tekst og beløb, og kontrollér udgående saldo efter importen.",
        ],
      },
      faq: [
        {
          q: "Har SaldoProof direkte integration med e-conomic?",
          a: "Nej. Du downloader en CSV- eller XLSX-fil og bruger programmets egen import. Så slipper du for at give tredjeparter adgang til bogføringen.",
        },
        {
          q: "Skal jeg redigere filen først?",
          a: "Ja, som regel skal du samle hævet og indsat i én beløbskolonne og rette datoformatet. Selve tallene er allerede kontrolleret, så du ændrer kun opsætningen.",
        },
      ],
    },
    {
      key: "bank-danske-bank",
      slug: "danske-bank-kontoudtog-til-excel",
      name: "Danske Bank: kontoudtog til Excel",
      title: "Danske Bank kontoudtog til Excel og CSV | SaldoProof",
      description:
        "Konvertér kontoudtog fra Danske Bank (PDF) til Excel og CSV til bogføringen. Hver saldo kontrolleres på øren, og intet gemmes.",
      eyebrow: "Danske Bank",
      h1: "Danske Bank-kontoudtog fra PDF til Excel",
      lead: "Skal du bruge posteringerne fra et kontoudtog fra Danske Bank i Excel eller bogføringen, for eksempel til årsafslutning eller en konto uden integration? SaldoProof læser PDF’en fra netbanken, genopbygger posteringerne og beviser, at saldiene stemmer.",
      sections: [
        {
          h: "Sådan får du kontoudtoget som PDF",
          p: [
            "Log ind i Danske Banks netbank eller District for erhverv, vælg kontoen og find kontoudtogene, typisk under dokumenter eller arkiv. Hent udtoget for den periode, du skal bruge, som PDF. Brug originalfilen: et scannet eller fotograferet udtog har intet tekstlag og kan ikke læses.",
          ],
        },
        {
          h: "Det gør SaldoProof med udtoget",
          p: [
            "Motoren finder kolonnerne for dato, tekst, rentedato, beløb eller hævet og indsat, og saldo, uanset hvor de står på siden. Beløb i dansk format, som 12.450,00, og datoer som 15.10.2026 tolkes korrekt.",
            "Har udtoget saldo på hver linje, bevises hver række. Har det kun indgående og udgående saldo, bevises totalen: indgående saldo + indsat − hævet = udgående saldo.",
          ],
        },
        {
          h: "Anvendelser",
          list: [
            "Årsafslutning og afstemning af bankkonto",
            "Efterregistrering af en periode",
            "Dokumentation til bank, revisor eller Skattestyrelsen",
            "Budget og analyse i Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Er SaldoProof tilknyttet Danske Bank?",
          a: "Nej. SaldoProof er et uafhængigt værktøj, der læser det kontoudtog, du selv har hentet. Danske Bank er et varemærke tilhørende Danske Bank A/S.",
        },
        {
          q: "Hvad hvis mit udtog ikke bliver læst?",
          a: "Bankerne ændrer layoutet en gang imellem. Får du besked om, at kolonnerne ikke blev fundet, så skriv til os via kontaktsiden, så prioriterer vi layoutet.",
        },
        {
          q: "Virker det til erhvervskonti?",
          a: "Ja. Både private konti og erhvervskonti virker, så længe PDF’en er hentet digitalt fra netbanken.",
        },
      ],
    },
    {
      key: "bank-jyske-bank",
      slug: "jyske-bank-kontoudtog-til-excel",
      name: "Jyske Bank: kontoudtog til Excel",
      title: "Jyske Bank kontoudtog til Excel og CSV – verificeret | SaldoProof",
      description:
        "Konvertér kontoudtog fra Jyske Bank i PDF til Excel og CSV med saldobevis på øren. Til bureauer, virksomheder og privatpersoner.",
      eyebrow: "Jyske Bank",
      h1: "Jyske Bank-kontoudtog fra PDF til Excel",
      lead: "Kontoudtogene fra Jyske Bank kommer som PDF. SaldoProof laver dem om til Excel og CSV og kontrollerer, at hver postering og saldo stemmer, så du trygt kan bruge tallene i bogføring og afstemning.",
      sections: [
        {
          h: "Hent PDF’en i netbanken",
          p: [
            "Log ind i Jyske Netbank, åbn kontoen og find kontoudtog eller dokumenter i arkivet. Hent den periode, du skal bruge, som PDF, og brug filen, som den er. Et scannet udtog har intet tekstlag og kan ikke læses.",
          ],
        },
        {
          h: "Kontrolleret, ikke bare kopieret",
          p: [
            "SaldoProof forankrer kolonnerne i overskriftsrækken, så et hævet beløb aldrig glider over i kolonnen for indsat. Har udtoget saldo pr. linje, kontrolleres hver række mod rækken ovenover. Desuden skal indgående saldo + indsat − hævet give udgående saldo, på øren.",
            "Finder kontrollen en afvigelse, ser du, hvilken række det drejer sig om, og den sandsynlige årsag, for eksempel to cifre, der har byttet plads.",
          ],
        },
        {
          h: "Også andre danske banker",
          p: [
            "Mange danske banker og sparekasser bruger et lignende layout med dato, tekst, beløb og saldo. Får du alligevel besked om, at kolonnerne ikke blev fundet, så skriv til os, så kigger vi på det.",
          ],
        },
      ],
      faq: [
        {
          q: "Er SaldoProof tilknyttet Jyske Bank?",
          a: "Nej. SaldoProof er et uafhængigt værktøj, der læser det kontoudtog, du selv har hentet. Jyske Bank er et varemærke tilhørende Jyske Bank A/S.",
        },
        {
          q: "Hvor mange måneder kan jeg konvertere ad gangen?",
          a: "Én PDF på op til 60 sider og 4,4 MB ad gangen. Længere perioder kan konverteres som flere filer.",
        },
        {
          q: "Bliver kontoudtoget gemt?",
          a: "Nej. Det behandles i hukommelsen og kasseres, så snart resultatet er sendt.",
        },
      ],
    },
  ],
};
