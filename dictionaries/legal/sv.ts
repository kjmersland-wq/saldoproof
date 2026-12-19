import type { LegalDictionary } from "@/lib/legal";

export const legalSv: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof utvecklas och drivs av {name}, fristående mjukvaruutvecklare i Polen.",
    payments: "Betalningar, fakturor och moms hanteras av Polar Software, Inc. som återförsäljare (merchant of record).",
    links: { imprint: "Juridisk information", privacy: "Integritetspolicy", terms: "Användarvillkor", cookies: "Kakor" },
  },
  updated: "Senast uppdaterad: {date}",
  addressLabel: "Adress",
  docs: {
    imprint: {
      title: "Juridisk information",
      description: "Vem som driver SaldoProof och hur du når oss.",
      sections: [
        {
          h: "Tjänsteleverantör",
          p: [
            "SaldoProof (saldoproof.com) utvecklas och drivs av {name}, en privatperson som arbetar som fristående mjukvaruutvecklare i Polen.",
            "E-post: {email}",
          ],
        },
        {
          h: "Försäljning och fakturering",
          p: [
            "Betalda abonnemang säljs av Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA) som är återförsäljare (merchant of record). Polar hanterar betalningen, utfärdar fakturor och sköter momsen. Polars köpvillkor gäller för ditt köp.",
          ],
        },
        {
          h: "Ansvarsfriskrivning",
          p: [
            "SaldoProof kontrollerar att siffrorna i ett kontoutdrag hänger ihop matematiskt. Tjänsten är inte revision, redovisning eller juridisk rådgivning, och resultatet ersätter inte din egen professionella granskning.",
          ],
        },
      ],
    },
    privacy: {
      title: "Integritetspolicy",
      description: "Så hanterar SaldoProof dina uppgifter – kort sagt: dina kontoutdrag sparas aldrig.",
      sections: [
        { h: "Personuppgiftsansvarig", p: ["Personuppgiftsansvarig enligt GDPR är {name}, Polen. Frågor och begäranden: {email}."] },
        {
          h: "Kontoutdrag som du laddar upp",
          p: [
            "Uppladdade PDF-filer bearbetas enbart i serverns minne för att ta fram verifieringsresultatet, som skickas direkt tillbaka till din webbläsare. Filen och de extraherade uppgifterna kasseras så snart svaret har skickats. De skrivs aldrig till disk, sparas inte i någon databas, loggas inte och används inte för att träna modeller.",
            "Rättslig grund: fullgörande av den tjänst du begär (art. 6.1 b GDPR).",
          ],
        },
        {
          h: "Licensnycklar",
          p: [
            "När du aktiverar en licens sparas nyckeln i webbläsarens lokala lagring så att du förblir upplåst. För att kontrollera nyckeln skickas den till Polars licenstjänst. Du kan ta bort den när som helst i exportdialogen.",
          ],
        },
        {
          h: "Betalningar",
          p: [
            "Betalningen sker på Polars sidor. Polar Software, Inc. behandlar dina betalnings- och faktureringsuppgifter som självständigt personuppgiftsansvarig enligt sin egen integritetspolicy. Vi får bara det som behövs för att hantera ditt abonnemang.",
          ],
        },
        {
          h: "Kontaktformulär",
          p: [
            "Meddelanden från kontaktformuläret levereras till vår e-postlåda av formulärtjänsten Web3Forms (web3forms.com). Vi använder ditt namn, din e-postadress och ditt meddelande endast för att svara dig, med stöd av vårt berättigade intresse av att besvara förfrågningar, och raderar dem när ärendet är avslutat.",
          ],
        },
        {
          h: "Drift och serverloggar",
          p: [
            "Webbplatsen drivs hos Vercel Inc. När du besöker den behandlas tekniska uppgifter som IP-adress, tidpunkt och begärd adress kortvarigt för att leverera webbplatsen och skydda den mot missbruk (berättigat intresse, art. 6.1 f GDPR). Innehållet i förfrågningar – även uppladdade filer – loggas inte. Överföring till USA sker med stöd av EU:s standardavtalsklausuler.",
            "Typsnitten levereras från vår egen domän. Vi använder inga annonsverktyg.",
          ],
        },
        {
          h: "Statistik (MMPboard)",
          p: [
            "Vi använder MMPboard (mmpboard.com) för att räkna sidvisningar, klick på de viktigaste knapparna och ett fåtal händelser, till exempel en slutförd verifiering eller en aktiverad licens. Händelserna innehåller aldrig innehåll från kontoutdrag, belopp, kontonummer eller licensnycklar. Statistiken hjälper oss att förbättra tjänsten (berättigat intresse, art. 6.1 f GDPR).",
          ],
        },
        {
          h: "Dina rättigheter",
          p: [
            "Du har rätt till tillgång, rättelse, radering, begränsning, dataportabilitet och att invända. Skriv till {email}. Du kan också klaga hos en tillsynsmyndighet – i Polen ordföranden för dataskyddsmyndigheten (UODO), i Sverige Integritetsskyddsmyndigheten (IMY).",
          ],
        },
      ],
    },
    terms: {
      title: "Användarvillkor",
      description: "Reglerna för att använda SaldoProof.",
      sections: [
        {
          h: "Tjänsten",
          p: [
            "SaldoProof omvandlar digitala kontoutdrag i PDF till CSV och XLSX och kontrollerar att saldona hänger ihop matematiskt. Gratisversionen ger fullt saldobevis och export av de första 10 raderna. Betalda abonnemang ger full export.",
          ],
        },
        {
          h: "Ditt ansvar",
          p: [
            "Ladda bara upp kontoutdrag som du har rätt att behandla. Granska alltid resultatet innan du använder det i bokföringen. ”Verifierad” betyder att de extraherade siffrorna går ihop – inte att själva kontoutdraget är äkta eller fullständigt.",
          ],
        },
        {
          h: "Abonnemang",
          p: [
            "Pro (€29 per månad) och Byrå (€99 per månad), exklusive moms, säljs och faktureras av Polar Software, Inc. som återförsäljare. Abonnemangen förnyas månadsvis och kan sägas upp när som helst med verkan från slutet av den pågående perioden. Lagstadgade konsumenträttigheter påverkas inte.",
          ],
        },
        { h: "Licensnycklar", p: ["Licensnycklar är personliga för köparen, eller för användarna i ett Byrå-abonnemang, och får inte delas offentligt eller säljas vidare."] },
        {
          h: "Tillgänglighet och ansvar",
          p: [
            "Vi gör vårt bästa för att SaldoProof ska vara korrekt och tillgänglig, men tjänsten tillhandahålls i befintligt skick. I den mån lagen tillåter är ansvaret begränsat till uppsåt och grov oaktsamhet. Tvingande ansvar, även gentemot konsumenter, påverkas inte.",
          ],
        },
        { h: "Tillämplig lag", p: ["Villkoren lyder under polsk rätt. Tvingande konsumentskyddsregler i ditt hemland gäller fortfarande."] },
      ],
    },
    cookies: {
      title: "Kakor",
      description: "SaldoProof använder inga reklamkakor.",
      sections: [
        {
          h: "Vad vi använder",
          p: [
            "SaldoProof sätter inga kakor för reklam. För besöksstatistik använder vi MMPboard, som laddar ett litet skript från mmpboard.com och registrerar sidvisningar och klick. Se integritetspolicyn för detaljer.",
            "Om du aktiverar en licens sparas nyckeln i webbläsarens lokala lagring. Den är nödvändig för funktionen du har bett om och lämnar aldrig din enhet annat än för att kontrolleras.",
          ],
        },
        { h: "Tredje parter", p: ["När du öppnar betalningen kommer du till Polar, som kan sätta de kakor som behövs för en säker betalning enligt sin egen policy."] },
      ],
    },
  },
};
