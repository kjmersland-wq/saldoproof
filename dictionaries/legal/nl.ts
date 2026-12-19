import type { LegalDictionary } from "@/lib/legal";

export const legalNl: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof wordt ontwikkeld en beheerd door {name}, onafhankelijk softwareontwikkelaar in Polen.",
    payments: "Betalingen, facturen en btw worden afgehandeld door Polar Software, Inc. als officiële verkoper (merchant of record).",
    links: { imprint: "Colofon", privacy: "Privacyverklaring", terms: "Gebruiksvoorwaarden", cookies: "Cookies" },
  },
  updated: "Laatst bijgewerkt: {date}",
  addressLabel: "Adres",
  docs: {
    imprint: {
      title: "Colofon",
      description: "Wie SaldoProof beheert en hoe je ons bereikt.",
      sections: [
        {
          h: "Dienstverlener",
          p: [
            "SaldoProof (saldoproof.com) wordt ontwikkeld en beheerd door {name}, een particulier die als onafhankelijk softwareontwikkelaar werkt in Polen.",
            "E-mail: {email}",
          ],
        },
        {
          h: "Verkoop en facturatie",
          p: [
            "Betaalde abonnementen worden verkocht door Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, VS), dat optreedt als officiële verkoper (merchant of record). Polar verwerkt de betaling, verstuurt facturen en regelt de btw. Op je aankoop zijn de koopvoorwaarden van Polar van toepassing.",
          ],
        },
        {
          h: "Disclaimer",
          p: [
            "SaldoProof controleert of de bedragen op een bankafschrift rekenkundig met elkaar kloppen. Het is geen accountantscontrole, boekhouddienst of juridisch advies, en de uitkomst vervangt je eigen professionele controle niet.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacyverklaring",
      description: "Hoe SaldoProof met je gegevens omgaat — kort gezegd: je afschriften worden nooit bewaard.",
      sections: [
        { h: "Verwerkingsverantwoordelijke", p: ["Verwerkingsverantwoordelijke in de zin van de AVG is {name}, Polen. Vragen en verzoeken: {email}."] },
        {
          h: "Bankafschriften die je uploadt",
          p: [
            "Geüploade pdf’s worden uitsluitend in het geheugen van de server verwerkt om het verificatieresultaat te maken, dat direct naar je browser teruggaat. Het bestand en de uitgelezen gegevens worden verwijderd zodra het antwoord is verstuurd. Ze worden nooit naar schijf geschreven, niet in een database opgeslagen, niet gelogd en niet gebruikt om modellen te trainen.",
            "Rechtsgrond: uitvoering van de dienst die je aanvraagt (art. 6 lid 1 sub b AVG).",
          ],
        },
        {
          h: "Licentiesleutels",
          p: [
            "Als je een licentie activeert, wordt de sleutel in de lokale opslag van je browser bewaard, zodat alles ontgrendeld blijft. Om de sleutel te controleren, wordt hij naar de licentiedienst van Polar gestuurd. Je kunt hem altijd verwijderen in het exportvenster.",
          ],
        },
        {
          h: "Betalingen",
          p: [
            "Het afrekenen gebeurt op de pagina’s van Polar. Polar Software, Inc. verwerkt je betaal- en factuurgegevens als zelfstandige verwerkingsverantwoordelijke volgens zijn eigen privacybeleid. Wij ontvangen alleen wat nodig is om je abonnement te beheren.",
          ],
        },
        {
          h: "Contactformulier",
          p: [
            "Berichten via het contactformulier worden door de formulierdienst Web3Forms (web3forms.com) in onze mailbox afgeleverd. We gebruiken je naam, e-mailadres en bericht alleen om je te antwoorden, op basis van ons gerechtvaardigd belang bij het beantwoorden van vragen, en verwijderen ze zodra de vraag is afgehandeld.",
          ],
        },
        {
          h: "Hosting en serverlogs",
          p: [
            "De website draait bij Vercel Inc. Bij een bezoek worden technische gegevens zoals IP-adres, tijdstip en opgevraagde URL kort verwerkt om de site te tonen en tegen misbruik te beschermen (gerechtvaardigd belang, art. 6 lid 1 sub f AVG). De inhoud van verzoeken — ook geüploade bestanden — wordt niet gelogd. Doorgifte naar de VS gebeurt op basis van de EU-modelcontractbepalingen.",
            "Lettertypen worden vanaf ons eigen domein geladen. We gebruiken geen advertentietools.",
          ],
        },
        {
          h: "Statistieken (MMPboard)",
          p: [
            "We gebruiken MMPboard (mmpboard.com) om paginaweergaven, klikken op de belangrijkste knoppen en enkele gebeurtenissen te tellen, zoals een voltooide verificatie of een geactiveerde licentie. Deze gebeurtenissen bevatten nooit inhoud van afschriften, bedragen, rekeningnummers of licentiesleutels. De statistieken helpen ons de dienst te verbeteren (gerechtvaardigd belang, art. 6 lid 1 sub f AVG).",
          ],
        },
        {
          h: "Je rechten",
          p: [
            "Je hebt recht op inzage, rectificatie, verwijdering, beperking, overdraagbaarheid en bezwaar. Mail naar {email}. Je kunt ook een klacht indienen bij een toezichthouder — in Polen de president van het Bureau voor de bescherming van persoonsgegevens (UODO), in Nederland de Autoriteit Persoonsgegevens.",
          ],
        },
      ],
    },
    terms: {
      title: "Gebruiksvoorwaarden",
      description: "De spelregels voor het gebruik van SaldoProof.",
      sections: [
        {
          h: "De dienst",
          p: [
            "SaldoProof zet digitale bankafschriften in pdf om naar CSV en XLSX en controleert of de saldi rekenkundig kloppen. Het gratis abonnement bevat het volledige saldobewijs en een export van de eerste 10 regels. Betaalde abonnementen ontgrendelen de volledige export.",
          ],
        },
        {
          h: "Jouw verantwoordelijkheid",
          p: [
            "Upload alleen afschriften die je mag verwerken. Controleer de uitkomst altijd voordat je die in je boekhouding gebruikt. ‘Geverifieerd’ betekent dat de uitgelezen bedragen sluiten — niet dat het afschrift zelf echt of volledig is.",
          ],
        },
        {
          h: "Abonnementen",
          p: [
            "Pro (€29 per maand) en Kantoor (€99 per maand), exclusief btw, worden verkocht en gefactureerd door Polar Software, Inc. als officiële verkoper. Abonnementen worden maandelijks verlengd en zijn altijd opzegbaar tegen het einde van de lopende periode. Je wettelijke rechten als consument blijven onverlet.",
          ],
        },
        { h: "Licentiesleutels", p: ["Licentiesleutels zijn persoonlijk voor de koper of voor de gebruikers van een Kantoor-abonnement en mogen niet openbaar worden gedeeld of doorverkocht."] },
        {
          h: "Beschikbaarheid en aansprakelijkheid",
          p: [
            "We doen er alles aan om SaldoProof nauwkeurig en beschikbaar te houden, maar de dienst wordt geleverd ‘zoals hij is’. Voor zover de wet dat toestaat, is de aansprakelijkheid beperkt tot opzet en grove nalatigheid. Dwingendrechtelijke aansprakelijkheid, ook jegens consumenten, blijft onverlet.",
          ],
        },
        { h: "Toepasselijk recht", p: ["Op deze voorwaarden is Pools recht van toepassing. Dwingende consumentenregels van je woonland blijven gelden."] },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof gebruikt geen advertentiecookies.",
      sections: [
        {
          h: "Wat we gebruiken",
          p: [
            "SaldoProof plaatst geen cookies voor advertenties. Voor bezoekersstatistieken gebruiken we MMPboard, dat een klein script van mmpboard.com laadt en paginaweergaven en klikken registreert. Details staan in het privacybeleid.",
            "Als je een licentie activeert, wordt de sleutel in de lokale opslag van je browser bewaard. Die is strikt noodzakelijk voor de functie die je hebt gevraagd en verlaat je apparaat alleen om te worden gecontroleerd.",
          ],
        },
        { h: "Derden", p: ["Ga je naar de betaalpagina, dan kom je bij Polar terecht. Polar kan de cookies plaatsen die nodig zijn voor een veilige betaling, volgens zijn eigen beleid."] },
      ],
    },
  },
};
