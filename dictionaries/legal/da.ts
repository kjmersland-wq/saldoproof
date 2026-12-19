import type { LegalDictionary } from "@/lib/legal";

export const legalDa: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof er udviklet og drives af {name}, selvstændig softwareudvikler i Polen.",
    payments: "Betalinger, fakturaer og moms håndteres af Polar Software, Inc. som forhandler (merchant of record).",
    links: { imprint: "Juridisk information", privacy: "Privatlivspolitik", terms: "Vilkår", cookies: "Cookies" },
  },
  updated: "Senest opdateret: {date}",
  addressLabel: "Adresse",
  docs: {
    imprint: {
      title: "Juridisk information",
      description: "Hvem der driver SaldoProof, og hvordan du kontakter os.",
      sections: [
        {
          h: "Tjenesteudbyder",
          p: [
            "SaldoProof (saldoproof.com) er udviklet og drives af {name}, en privatperson, der arbejder som selvstændig softwareudvikler i Polen.",
            "E-mail: {email}",
          ],
        },
        {
          h: "Salg og fakturering",
          p: [
            "Betalte abonnementer sælges af Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA), som er forhandler (merchant of record). Polar behandler betalingen, udsteder fakturaer og håndterer momsen. Polars købsvilkår gælder for dit køb.",
          ],
        },
        {
          h: "Ansvarsfraskrivelse",
          p: [
            "SaldoProof kontrollerer, om tallene i et kontoudtog hænger matematisk sammen. Tjenesten er ikke revision, bogføring eller juridisk rådgivning, og resultatet erstatter ikke din egen faglige gennemgang.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privatlivspolitik",
      description: "Sådan behandler SaldoProof dine data – kort sagt: dine kontoudtog gemmes aldrig.",
      sections: [
        { h: "Dataansvarlig", p: ["Dataansvarlig efter GDPR er {name}, Polen. Spørgsmål og anmodninger: {email}."] },
        {
          h: "Kontoudtog, du uploader",
          p: [
            "Uploadede PDF-filer behandles udelukkende i serverens hukommelse for at danne verificeringsresultatet, som sendes direkte tilbage til din browser. Filen og de udtrukne data kasseres, så snart svaret er sendt. De skrives aldrig til disk, gemmes ikke i en database, logges ikke og bruges ikke til at træne modeller.",
            "Retsgrundlag: opfyldelse af den tjeneste, du beder om (GDPR art. 6, stk. 1, litra b).",
          ],
        },
        {
          h: "Licensnøgler",
          p: [
            "Når du aktiverer en licens, gemmes nøglen i browserens lokale lager, så du forbliver låst op. For at kontrollere nøglen sendes den til Polars licenstjeneste. Du kan til enhver tid fjerne den i eksportvinduet.",
          ],
        },
        {
          h: "Betalinger",
          p: [
            "Betalingen foregår på Polars sider. Polar Software, Inc. behandler dine betalings- og faktureringsoplysninger som selvstændig dataansvarlig efter sin egen privatlivspolitik. Vi modtager kun det, der er nødvendigt for at administrere dit abonnement.",
          ],
        },
        {
          h: "Kontaktformular",
          p: [
            "Beskeder fra kontaktformularen leveres til vores postkasse af formulartjenesten Web3Forms (web3forms.com). Vi bruger dit navn, din e-mailadresse og din besked udelukkende til at svare dig, på grundlag af vores legitime interesse i at besvare henvendelser, og sletter dem, når sagen er afsluttet.",
          ],
        },
        {
          h: "Hosting og serverlogs",
          p: [
            "Hjemmesiden drives hos Vercel Inc. Når du besøger den, behandles tekniske data som IP-adresse, tidspunkt og den ønskede adresse kortvarigt for at levere siden og beskytte den mod misbrug (legitim interesse, GDPR art. 6, stk. 1, litra f). Indholdet af forespørgsler – herunder uploadede filer – logges ikke. Overførsel til USA sker på grundlag af EU’s standardkontraktbestemmelser.",
            "Skrifttyperne leveres fra vores eget domæne. Vi bruger ingen annonceværktøjer.",
          ],
        },
        {
          h: "Statistik (MMPboard)",
          p: [
            "Vi bruger MMPboard (mmpboard.com) til at tælle sidevisninger, klik på de vigtigste knapper og nogle få hændelser, fx en gennemført verificering eller en aktiveret licens. Hændelserne indeholder aldrig indhold fra kontoudtog, beløb, kontonumre eller licensnøgler. Statistikken hjælper os med at forbedre tjenesten (legitim interesse, GDPR art. 6, stk. 1, litra f).",
          ],
        },
        {
          h: "Dine rettigheder",
          p: [
            "Du har ret til indsigt, berigtigelse, sletning, begrænsning, dataportabilitet og indsigelse. Skriv til {email}. Du kan også klage til en tilsynsmyndighed – i Polen formanden for databeskyttelseskontoret (UODO), i Danmark Datatilsynet.",
          ],
        },
      ],
    },
    terms: {
      title: "Vilkår",
      description: "Reglerne for brug af SaldoProof.",
      sections: [
        {
          h: "Tjenesten",
          p: [
            "SaldoProof konverterer digitale kontoudtog i PDF til CSV og XLSX og kontrollerer, at saldiene hænger matematisk sammen. Den gratis version giver fuldt saldobevis og eksport af de første 10 rækker. Betalte abonnementer giver fuld eksport.",
          ],
        },
        {
          h: "Dit ansvar",
          p: [
            "Upload kun kontoudtog, som du har ret til at behandle. Gennemgå altid resultatet, før du bruger det i bogføringen. »Verificeret« betyder, at de udtrukne tal går op – ikke at selve kontoudtoget er ægte eller fuldstændigt.",
          ],
        },
        {
          h: "Abonnementer",
          p: [
            "Pro (€29 pr. måned) og Bureau (€99 pr. måned), ekskl. moms, sælges og faktureres af Polar Software, Inc. som forhandler. Abonnementerne fornyes månedligt og kan opsiges når som helst med virkning fra udgangen af den løbende periode. Lovbestemte forbrugerrettigheder berøres ikke.",
          ],
        },
        { h: "Licensnøgler", p: ["Licensnøgler er personlige for køberen eller for brugerne i et Bureau-abonnement og må ikke deles offentligt eller videresælges."] },
        {
          h: "Tilgængelighed og ansvar",
          p: [
            "Vi gør vores bedste for, at SaldoProof er korrekt og tilgængelig, men tjenesten leveres, som den er. I det omfang loven tillader det, er ansvaret begrænset til forsæt og grov uagtsomhed. Ufravigeligt ansvar, herunder over for forbrugere, berøres ikke.",
          ],
        },
        { h: "Lovvalg", p: ["Vilkårene er underlagt polsk ret. Ufravigelige forbrugerbeskyttelsesregler i dit bopælsland gælder fortsat."] },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof bruger ingen reklamecookies.",
      sections: [
        {
          h: "Hvad vi bruger",
          p: [
            "SaldoProof sætter ingen cookies til reklame. Til besøgsstatistik bruger vi MMPboard, som indlæser et lille script fra mmpboard.com og registrerer sidevisninger og klik. Se privatlivspolitikken for detaljer.",
            "Hvis du aktiverer en licens, gemmes nøglen i browserens lokale lager. Den er nødvendig for den funktion, du har bedt om, og forlader kun din enhed for at blive kontrolleret.",
          ],
        },
        { h: "Tredjeparter", p: ["Når du åbner betalingen, sendes du videre til Polar, som kan sætte de cookies, der er nødvendige for en sikker betaling, efter sin egen politik."] },
      ],
    },
  },
};
