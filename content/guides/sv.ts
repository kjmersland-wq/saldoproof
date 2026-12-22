import type { LocaleGuides } from "./types";

export const sv: LocaleGuides = {
  ui: {
    hub: {
      slug: "guider",
      name: "Guider",
      title: "Guider: kontoutdrag till Excel, CSV och bokföring | SaldoProof",
      description:
        "Guider för redovisningskonsulter och ekonomiansvariga: kontoutdrag från PDF till Excel och CSV, import i Fortnox och Visma, och kontroll av saldon.",
      h1: "Guider: kontoutdrag, Excel och verifierade siffror",
      lead: "Praktiska guider för redovisningskonsulter, bokförare och ekonomiavdelningar som behöver transaktionerna från ett kontoutdrag i ett kalkylark eller ett bokföringsprogram, utan att knappa in dem och utan att gissa.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Guider",
      cta: "Konvertera ett kontoutdrag gratis",
      ctaSecondary: "Så fungerar verifieringen",
      ctaNote: "Inget konto behövs. PDF:en bearbetas i minnet och sparas aldrig.",
      faqTitle: "Vanliga frågor",
      related: "Fler guider",
      checkLink: "Kontrollera om ett kontoutdrag stämmer",
      accountantsLink: "Så använder redovisningskonsulter SaldoProof",
      proofTitle: "SaldoProof-kontrollen",
      proofBody:
        "Varje löpande saldo måste följa av raden ovanför, och hela utdraget måste gå ihop: ingående saldo + insättningar − uttag = utgående saldo, på öret. Läses en siffra fel flaggas raden.",
      bottomTitle: "Prova med ditt eget kontoutdrag",
      bottomBody:
        "Släpp en PDF och se saldobeviset på några sekunder. Verifieringen är gratis, och de första 10 raderna kan laddas ner gratis som CSV eller Excel.",
    },
    homeFaq: {
      title: "Vanliga frågor",
      items: [
        {
          q: "Hur gör jag om ett kontoutdrag från PDF till Excel?",
          a: "Ladda ner kontoutdraget som PDF från internetbanken och släpp det i SaldoProof. Motorn bygger upp transaktionerna rad för rad, bevisar varje saldo och låter dig ladda ner en XLSX-fil med riktiga tal och datum, plus ett eget verifieringsblad.",
          link: { to: "excel", label: "Se vad Excel-filen innehåller" },
        },
        {
          q: "Kan jag verifiera flera månader samtidigt?",
          a: "Ja. Välj eller släpp alla PDF:er samtidigt, upp till 24. SaldoProof bevisar varje kontoutdrag för sig och sedan kedjan mellan dem: varje utgående saldo måste vara lika med nästa ingående saldo på öret, utan saknade dagar och med samma konto hela vägen. Ett kontoutdrag som saknas eller har ändrats syns exakt där kedjan bryts. Kedjebeviset är gratis.",
        },
        {
          q: "Är SaldoProof gratis?",
          a: "Verifieringen är gratis och kräver inget konto: du får hela saldobeviset för alla rader och kan exportera de första 10 raderna som CSV eller XLSX. Pro (29 € per månad) ger obegränsat antal rader och full export. Byrå (99 € per månad) ger 5 användare för redovisningsbyråer.",
        },
        {
          q: "Sparas mina kontoutdrag?",
          a: "Nej. PDF-filerna bearbetas i minnet och kastas så snart svaret har skickats. Ingenting skrivs till disk, loggas eller används för att träna modeller.",
          link: { to: "privacy", label: "Läs integritetspolicyn" },
        },
        {
          q: "Använder SaldoProof AI eller OCR?",
          a: "Nej. Utläsningen är deterministisk: varje siffra läses från PDF:ens textlager utifrån sin exakta position på sidan. Samma PDF ger alltid samma resultat, och saldobeviset visar om det stämmer.",
        },
        {
          q: "Vilka banker stöds?",
          a: "SaldoProof läser digitala kontoutdrag med kolumner för datum, text och belopp eller insättning/uttag, som svenska banker som Handelsbanken, Swedbank, SEB och Nordea använder. Format som 1 250,50 och ÅÅÅÅ-MM-DD hanteras. Hittar vi inte kolumnerna säger vi det i stället för att gissa.",
          link: { to: "contact", label: "Fråga om din banks format" },
        },
        {
          q: "Kan den läsa skannade kontoutdrag?",
          a: "Inte än. SaldoProof läser PDF:er nedladdade från internetbanken, som har ett textlager. En skanning eller ett foto innehåller bara pixlar, och då avvisar vi hellre filen än gissar.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "kontoutdrag-till-excel",
      name: "Kontoutdrag från PDF till Excel",
      title: "Kontoutdrag från PDF till Excel – kontrollerat på öret | SaldoProof",
      description:
        "Omvandla kontoutdraget från PDF till Excel med riktiga tal och datum, och ett saldobevis som visar att varje rad stämmer. Gratis att prova, inget sparas.",
      eyebrow: "PDF till Excel",
      h1: "Kontoutdrag från PDF till Excel, med bevis på att siffrorna stämmer",
      lead: "De flesta PDF-till-Excel-verktyg kopierar det de ser och låter dig hitta felen själv. SaldoProof bygger upp transaktionerna från kontoutdraget och bevisar dem: varje löpande saldo kontrolleras mot raden ovanför, och hela utdraget måste gå ihop på öret.",
      sections: [
        {
          h: "Därför blir det fel med kopiera-klistra och vanliga konverterare",
          p: [
            "Kontoutdrag är gjorda för att skrivas ut, inte för att analyseras. Kolumner flyttar sig mellan sidorna, texter bryts över två rader, och belopp skrivs som 1 250,50 eller −1 250,50. Vanliga PDF-konverterare läser sidan i läsordning, så ett uttag kan hamna i fel kolumn, eller en radbruten text bli en egen transaktion.",
            "Resultatet ser ut som ett kalkylark, men ingen kan säga om det är komplett. För avstämning, revision eller en låneansökan räcker inte det.",
          ],
        },
        {
          h: "Det här får du i Excel-filen",
          p: ["XLSX-exporten är byggd för redovisningsarbete, inte bara för att läsa:"],
          list: [
            "Riktiga tal och datum, så SUMMA, filter och pivottabeller fungerar direkt",
            "Separata kolumner för uttag, insättning och löpande saldo",
            "Texter som banken bryter över flera rader slås ihop korrekt",
            "Ett verifieringsblad med ingående saldo, summor, utgående saldo och resultatet av kontrollen",
          ],
        },
        {
          h: "Så fungerar beviset",
          p: [
            "SaldoProof läser varje ord på sidan med koordinater och förankrar kolumnerna i rubrikraden: belopp efter högerkanten, text efter vänsterkanten. Sedan kontrolleras räkningen. Har utdraget saldo per rad måste varje rad vara lika med föregående saldo plus eller minus beloppet. Till sist måste ingående saldo + insättningar − uttag vara lika med utgående saldo.",
            "Går något inte ihop ser du exakt vilken rad som bryter kedjan och varför, till exempel ett tecken i fel kolumn eller två siffror som bytt plats.",
          ],
        },
      ],
      steps: {
        h: "Från PDF till Excel i fyra steg",
        items: [
          "Ladda ner kontoutdraget som PDF från internetbanken (skanna eller fotografera det inte).",
          "Släpp PDF:en i SaldoProof på startsidan.",
          "Läs verifieringsrapporten: grönt betyder att varje saldo är bevisat.",
          "Ladda ner Excel-filen (XLSX) eller CSV.",
        ],
      },
      faq: [
        {
          q: "Kan jag konvertera kontoutdrag med många sidor?",
          a: "Ja. Utdrag på upp till 60 sidor och 4,4 MB stöds, och saldon som förs över mellan sidor känns igen. Beviset omfattar alla rader. Gratisversionen exporterar de första 10 raderna, Pro exporterar alla.",
        },
        {
          q: "Förstår Excel att talen är tal?",
          a: "Ja. XLSX-filen lagrar belopp som tal och datum som datum, så du kan räkna med dem direkt, oavsett språkinställningar i Excel.",
        },
        {
          q: "Vad händer om min banks layout inte känns igen?",
          a: "Då får du ett tydligt meddelande i stället för ett halvrätt kalkylark. Berätta via kontaktsidan vilken bank det gäller, så tittar vi på att stödja layouten.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "kontoutdrag-pdf-till-csv",
      name: "Kontoutdrag från PDF till CSV",
      title: "Kontoutdrag från PDF till CSV – redo för import | SaldoProof",
      description:
        "Omvandla kontoutdrag i PDF till ren CSV för import i bokföringsprogram eller kalkylark. Varje saldo kontrollerat på öret, inget sparas.",
      eyebrow: "PDF till CSV",
      h1: "Kontoutdrag från PDF till CSV, redo att importera",
      lead: "CSV är formatet som bokföringsprogram, skript och rapportverktyg vill ha. SaldoProof tar ut transaktionerna ur kontoutdraget till en ren och konsekvent CSV-fil, och bevisar att siffrorna stämmer med bankens egna saldon innan du importerar en enda rad.",
      sections: [
        {
          h: "En CSV-fil du slipper städa",
          p: [
            "Varje rad är en transaktion: bokföringsdag, valutadag när banken anger den, text, referens, uttag, insättning och löpande saldo. Radbrutna texter slås ihop, sidhuvuden och överförda saldon tas bort, och belopp normaliseras från format som 1 250,50 eller −1 250,50.",
          ],
          list: [
            "Nordiskt Excel-format: semikolon som avgränsare och decimalkomma",
            "Samma kolumner oavsett bank",
            "UTF-8, så å, ä och ö klarar importen",
          ],
        },
        {
          h: "Därför ska siffrorna kontrolleras före import",
          p: [
            "När transaktionerna väl ligger i bokföringen är en saknad rad eller ett omvänt tecken dyrt att hitta. SaldoProof godkänner inte en CSV som inte stämmer mot ingående och utgående saldo, och pekar ut exakt vilken rad som bryter kedjan.",
          ],
        },
        {
          h: "CSV eller Excel?",
          p: [
            "Välj CSV för import i bokföringsprogram, databaser och skript. Välj XLSX när en person ska arbeta vidare med siffrorna, eller när du vill ha verifieringsbladet med som dokumentation.",
          ],
        },
      ],
      steps: {
        h: "Från PDF till CSV",
        items: [
          "Ladda ner det ursprungliga kontoutdraget som PDF från internetbanken.",
          "Släpp det i SaldoProof och vänta på beviset (oftast några sekunder).",
          "Kontrollera att rapporten säger Verifierad på öret.",
          "Ladda ner CSV-filen och importera den där du behöver den.",
        ],
      },
      faq: [
        {
          q: "Vilken avgränsare använder CSV-filen?",
          a: "Semikolon och decimalkomma, som svensk Excel förväntar sig. Vissa bokföringsprogram kräver ett annat upplägg, så kontrollera vad ditt program godtar före importen.",
        },
        {
          q: "Kan jag konvertera konton i utländsk valuta?",
          a: "Ja. SEK, NOK, DKK, EUR, PLN, GBP, USD med flera känns igen, och valutan läses från utdraget eller IBAN-numret.",
        },
        {
          q: "Finns det ett API?",
          a: "Verifieringsmotorn ligger bakom en enkel HTTP-endpoint. Vill du behandla många utdrag automatiskt, hör av dig via kontaktsidan.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "redovisningskonsult",
      name: "För redovisningskonsulter och byråer",
      title: "Kontoutdrag till Excel för redovisningskonsulter | SaldoProof",
      description:
        "Sluta knappa in kundernas kontoutdrag. SaldoProof gör om PDF till Excel och CSV och bevisar varje saldo, så att avstämningen är dokumenterad.",
      eyebrow: "För redovisningskonsulter",
      h1: "Kontoutdrag till Excel, byggt för redovisningskonsulter",
      lead: "Kunderna skickar PDF. Ditt system behöver transaktioner. SaldoProof överbryggar glappet med en utläsning du kan granska: varje siffra läst deterministiskt, varje saldo bevisat, och ett verifieringsblad du kan lägga till underlaget.",
      sections: [
        {
          h: "Typiska situationer",
          list: [
            "Bokslut där kunden bara har PDF-utdrag för ett konto utan bankkoppling",
            "Eftersläpande bokföring för en ny kund",
            "Konton i utländska banker som bokföringsprogrammet inte kan hämta från",
            "Due diligence och revision, där du måste visa att siffrorna är kompletta",
          ],
          p: [],
        },
        {
          h: "Dokumenterat, inte bara konverterat",
          p: [
            "Varje Excel-export har ett verifieringsblad: ingående saldo, summa insättningar, summa uttag, beräknat och angivet utgående saldo, och differensen (noll när allt är verifierat). Bifoga det, så dokumenterar avstämningen sig själv.",
            "Går ett utdrag inte ihop säger SaldoProof det och pekar ut raden. Det är ofta första tecknet på en saknad sida eller en redigerad PDF.",
          ],
        },
        {
          h: "Integritet som kunderna accepterar",
          p: [
            "Utdragen bearbetas i minnet och kastas direkt. Inget sparas, loggas eller används för att träna modeller, och du behöver inget konto. Det är enkelt att förklara både för kunden och i registret över behandlingar enligt GDPR.",
          ],
        },
      ],
      steps: {
        h: "Planer för byråer",
        items: [
          "Gratis: full verifiering av alla utdrag och export av 10 rader, utan konto.",
          "Pro, 29 € per månad: obegränsat antal rader, full CSV- och XLSX-export och avvikelserapport per rad.",
          "Byrå, 99 € per månad: allt i Pro med 5 användare, prioriterat stöd för nya banklayouter och faktura med EU-moms.",
        ],
      },
      faq: [
        {
          q: "Kan hela byrån använda ett abonnemang?",
          a: "Byråplanen har 5 användare. Licensnyckeln aktiveras i varje webbläsare som ska använda den.",
        },
        {
          q: "Ersätter det bankkopplingen i bokföringsprogrammet?",
          a: "Nej. Använd bankkoppling där den finns. SaldoProof är för fallen där du bara har en PDF, och för att bevisa att PDF:en och kalkylarket säger samma sak.",
        },
        {
          q: "Skriver ni personuppgiftsbiträdesavtal?",
          a: "Eftersom inga kontouppgifter sparas finns det mycket lite att behandla. Hör av dig om byrån behöver ett biträdesavtal.",
        },
      ],
    },
    {
      key: "check",
      slug: "kontrollera-kontoutdrag",
      name: "Kontrollera att ett kontoutdrag stämmer",
      title: "Kontrollera om ett kontoutdrag är korrekt eller ändrat | SaldoProof",
      description:
        "Kontrollera om ett kontoutdrag i PDF går ihop: SaldoProof bevisar varje löpande saldo och flaggar raden där ett belopp lästs fel eller ändrats.",
      eyebrow: "Kontroll",
      h1: "Kontrollera om ett kontoutdrag går ihop",
      lead: "Ett kontoutdrag är ett slutet system: ingående saldo plus alla transaktioner måste bli utgående saldo. SaldoProof testar just det, rad för rad, och visar exakt var utdraget slutar gå ihop.",
      sections: [
        {
          h: "Det här fångar kontrollen",
          list: [
            "Ett belopp som ändrats utan att saldona justerats",
            "Siffror som bytt plats, till exempel 1 520 i stället för 1 250 (differensen är delbar med 9)",
            "Ett tecken i fel kolumn: ett uttag som står som insättning",
            "Saknade rader eller en saknad sida mellan två saldon",
            "Ett IBAN-nummer med ogiltig kontrollsiffra",
          ],
          p: [],
        },
        {
          h: "Det här kan den inte bevisa",
          p: [
            "SaldoProof kontrollerar att utdraget är aritmetiskt konsekvent. Den som räknar om varje saldo perfekt kan skapa en konsekvent förfalskning. Vid beslut som beror på äktheten, till exempel uthyrning eller lån, bör du också be om utdraget direkt från banken.",
            "Använd så är kontrollen ett snabbt första filter: de flesta redigerade PDF:er är ändrade på ett ställe, och ett ställe räcker för att bryta kedjan.",
          ],
        },
        {
          h: "Prova med ett manipulerat exempel",
          p: [
            "På startsidan kan du ladda ett fiktivt kontoutdrag där en siffra har ändrats. SaldoProof flaggar exakt den raden, visar förväntat saldo och differensen, och förklarar den troliga orsaken.",
          ],
        },
      ],
      faq: [
        {
          q: "Vem använder det här?",
          a: "Redovisningskonsulter och revisorer, hyresvärdar och långivare som får kontoutdrag som PDF, och ekonomiavdelningar som kontrollerar utdrag före import.",
        },
        {
          q: "Är kontrollen gratis?",
          a: "Ja. Hela saldobeviset är gratis för alla utdrag, utan konto.",
        },
        {
          q: "Sparas utdraget efter kontrollen?",
          a: "Nej. Det bearbetas i minnet och kastas så snart resultatet har skickats.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "importera-kontoutdrag-fortnox-visma",
      name: "Import i Fortnox, Visma och Bokio",
      title: "Importera kontoutdrag från PDF i Fortnox och Visma | SaldoProof",
      description:
        "Bara kontoutdraget som PDF? Gör om det till en kontrollerad Excel- eller CSV-fil och se vilka kolumner Fortnox, Visma eEkonomi och Bokio behöver.",
      eyebrow: "Import i bokföringen",
      h1: "Importera kontoutdrag från PDF i Fortnox, Visma och Bokio",
      lead: "När ett konto saknar bankkoppling, eller du behöver historik från innan kopplingen sattes upp, är PDF:en kanske allt du har. SaldoProof gör om den till kontrollerade Excel- och CSV-filer. Här ser du vad programmen förväntar sig och vad du behöver anpassa före importen.",
      sections: [
        {
          h: "Så ser filen från SaldoProof ut",
          p: [
            "SaldoProof kopplar inte upp sig mot ditt bokföringsprogram. Du får en CSV- eller Excel-fil med kolumnerna Date, Value date, Description, Reference, Debit, Credit, Balance och Row verified. CSV-filen har semikolon, decimalkomma och datum som DD.MM.ÅÅÅÅ.",
            "Fortnox, Visma och Bokio vill ha ett belopp med tecken i stället för separata kolumner. Öppna Excel-filen, lägg till en kolumn med formeln =F2-E2 och kopiera den nedåt. Insättningar blir positiva och uttag negativa.",
          ],
        },
        {
          h: "Det här förväntar sig programmen",
          p: [
            "Kontrollerat i december 2026. Format ändras, så jämför med programmets egen hjälpsida.",
          ],
          list: [
            "Fortnox: läser bankernas egna filformat. För flera banker klistrar du in uppgifterna i Fortnox exempelfil med kolumner för datum, beskrivning och belopp. Bara konton i SEK stöds.",
            "Visma eEkonomi (nu Spiris Bokföring): CSV med datum, till exempel ÅÅÅÅ-MM-DD, referens och ett belopp där uttag har minustecken.",
            "Bokio: klistra in rader från Excel med kolumnerna Datum, Meddelande och Belopp. Datum ska vara ÅÅÅÅ-MM-DD och tusentalsavgränsaren avstängd.",
          ],
        },
        {
          h: "Tips för en ren import",
          p: [],
          list: [
            "Ändra datumkolumnen till ÅÅÅÅ-MM-DD i Excel",
            "Ta bort kolumner som importen inte frågar efter, till exempel Balance och Row verified",
            "Börja med en kort period och jämför utgående saldo med verifieringsbladet",
            "Spara den ursprungliga XLSX-filen med verifieringsbladet som dokumentation",
          ],
        },
      ],
      steps: {
        h: "Från PDF till bokföringen",
        items: [
          "Konvertera utdraget i SaldoProof och kontrollera att det är verifierat.",
          "Ladda ner Excel-filen och gör en kolumn med belopp och tecken.",
          "Anpassa datum och kolumner till programmet och importera eller klistra in raderna.",
          "Kontrollera utgående saldo efter importen.",
        ],
      },
      faq: [
        {
          q: "Har SaldoProof direkt integration med Fortnox?",
          a: "Nej. Du laddar ner en CSV- eller XLSX-fil och använder programmets egen import. Då slipper du ge tredje part åtkomst till bokföringen.",
        },
        {
          q: "Måste jag redigera filen först?",
          a: "Ja, för Fortnox, Visma eEkonomi och Bokio behöver du ett belopp med tecken och rätt datumformat. Själva siffrorna är redan kontrollerade, så du ändrar bara upplägget.",
        },
      ],
    },
    {
      key: "bank-handelsbanken",
      slug: "handelsbanken-kontoutdrag-till-excel",
      name: "Handelsbanken: kontoutdrag till Excel",
      title: "Handelsbanken kontoutdrag till Excel och CSV | SaldoProof",
      description:
        "Gör om kontoutdrag från Handelsbanken (PDF) till Excel och CSV för bokföringen. Varje saldo kontrolleras på öret och inget sparas.",
      eyebrow: "Handelsbanken",
      h1: "Handelsbanken-kontoutdrag från PDF till Excel",
      lead: "Behöver du transaktionerna från ett kontoutdrag från Handelsbanken i Excel eller bokföringen, till exempel inför bokslut eller för ett konto utan bankkoppling? SaldoProof läser PDF:en från internetbanken, bygger upp transaktionerna och bevisar att saldona stämmer.",
      sections: [
        {
          h: "Så får du kontoutdraget som PDF",
          p: [
            "Logga in i Handelsbankens internetbank för privat eller företag, välj kontot och leta upp kontoutdragen, ofta under dokument eller arkiv. Ladda ner utdraget för perioden du behöver som PDF. Använd originalfilen: ett skannat eller fotograferat utdrag har inget textlager och kan inte läsas.",
          ],
        },
        {
          h: "Vad SaldoProof gör med utdraget",
          p: [
            "Motorn hittar kolumnerna för datum, text, belopp eller insättning och uttag, och saldo, oavsett var de står på sidan. Belopp i svenskt format, som 12 450,00, och datum som 2026-10-15 tolkas rätt.",
            "Har utdraget saldo på varje rad bevisas varje rad. Har det bara ingående och utgående saldo bevisas summan: ingående saldo + insättningar − uttag = utgående saldo.",
          ],
        },
        {
          h: "Användningsområden",
          list: [
            "Bokslut och avstämning av bankkonto",
            "Efterregistrering av en period",
            "Underlag till bank, revisor eller Skatteverket",
            "Budget och analys i Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Är SaldoProof knutet till Handelsbanken?",
          a: "Nej. SaldoProof är ett fristående verktyg som läser kontoutdraget du själv har laddat ner. Handelsbanken är ett varumärke som tillhör Svenska Handelsbanken AB.",
        },
        {
          q: "Vad händer om mitt utdrag inte läses?",
          a: "Bankerna ändrar layouten ibland. Får du ett meddelande om att kolumnerna inte hittades, skriv till oss via kontaktsidan, så prioriterar vi layouten.",
        },
        {
          q: "Fungerar det för företagskonton?",
          a: "Ja. Både privat- och företagskonton fungerar, så länge PDF:en är nedladdad digitalt från internetbanken.",
        },
      ],
    },
    {
      key: "bank-swedbank",
      slug: "swedbank-kontoutdrag-till-excel",
      name: "Swedbank: kontoutdrag till Excel",
      title: "Swedbank kontoutdrag till Excel och CSV – verifierat | SaldoProof",
      description:
        "Gör om kontoutdrag från Swedbank och sparbankerna i PDF till Excel och CSV, med saldobevis på öret. För byråer, företag och privatpersoner.",
      eyebrow: "Swedbank",
      h1: "Swedbank-kontoutdrag från PDF till Excel",
      lead: "Kontoutdragen från Swedbank och sparbankerna kommer som PDF. SaldoProof gör om dem till Excel och CSV och kontrollerar att varje transaktion och saldo stämmer, så att du kan använda siffrorna tryggt i bokföring och avstämning.",
      sections: [
        {
          h: "Hämta PDF:en från internetbanken",
          p: [
            "Logga in i Swedbanks internetbank, öppna kontot och leta upp kontoutdrag eller dokument. Ladda ner perioden du behöver som PDF och använd filen som den är. Ett skannat utdrag har inget textlager och kan inte läsas.",
          ],
        },
        {
          h: "Kontrollerat, inte bara kopierat",
          p: [
            "SaldoProof förankrar kolumnerna i rubrikraden, så ett uttag glider aldrig över till insättningskolumnen. Har utdraget saldo per rad kontrolleras varje rad mot raden ovanför. Dessutom måste ingående saldo + insättningar − uttag bli utgående saldo, på öret.",
            "Hittar kontrollen en avvikelse ser du vilken rad det gäller och den troliga orsaken, till exempel två siffror som bytt plats.",
          ],
        },
        {
          h: "Även för sparbankerna",
          p: [
            "Sparbankerna som samarbetar med Swedbank använder i stort sett samma kontoutdrag. Får du ändå ett meddelande om att kolumnerna inte hittades, hör av dig, så tittar vi på det.",
          ],
        },
      ],
      faq: [
        {
          q: "Är SaldoProof knutet till Swedbank?",
          a: "Nej. SaldoProof är ett fristående verktyg som läser kontoutdraget du själv har laddat ner. Swedbank är ett varumärke som tillhör Swedbank AB.",
        },
        {
          q: "Hur många månader kan jag konvertera åt gången?",
          a: "En PDF på upp till 60 sidor och 4,4 MB åt gången. Längre perioder kan konverteras som flera filer.",
        },
        {
          q: "Sparas kontoutdraget?",
          a: "Nej. Det bearbetas i minnet och kastas så snart resultatet har skickats.",
        },
      ],
    },
  ],
};
