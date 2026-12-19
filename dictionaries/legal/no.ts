import type { LegalDictionary } from "@/lib/legal";

export const legalNo: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof er utviklet og drives av {name}, selvstendig programvareutvikler i Polen.",
    payments: "Betaling, fakturaer og mva. håndteres av Polar Software, Inc. som forhandler (merchant of record).",
    links: { imprint: "Juridisk informasjon", privacy: "Personvernerklæring", terms: "Vilkår for bruk", cookies: "Informasjonskapsler" },
  },
  updated: "Sist oppdatert: {date}",
  addressLabel: "Adresse",
  docs: {
    imprint: {
      title: "Juridisk informasjon",
      description: "Hvem som driver SaldoProof, og hvordan du når oss.",
      sections: [
        {
          h: "Tjenesteleverandør",
          p: [
            "SaldoProof (saldoproof.com) er utviklet og drives av {name}, en privatperson som arbeider som selvstendig programvareutvikler i Polen.",
            "E-post: {email}",
          ],
        },
        {
          h: "Salg og fakturering",
          p: [
            "Betalte abonnementer selges av Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA), som er forhandler (merchant of record). Polar behandler betalingen, utsteder fakturaer og håndterer mva. Polars kjøpsvilkår gjelder for kjøpet ditt.",
          ],
        },
        {
          h: "Ansvarsforbehold",
          p: [
            "SaldoProof kontrollerer om tallene i en kontoutskrift henger matematisk sammen. Tjenesten er ikke revisjon, regnskapsføring eller juridisk rådgivning, og resultatet erstatter ikke din egen faglige kontroll.",
          ],
        },
      ],
    },
    privacy: {
      title: "Personvernerklæring",
      description: "Slik behandler SaldoProof dataene dine — kort sagt: kontoutskriftene dine lagres aldri.",
      sections: [
        { h: "Behandlingsansvarlig", p: ["Behandlingsansvarlig etter GDPR er {name}, Polen. Spørsmål og henvendelser: {email}."] },
        {
          h: "Kontoutskrifter du laster opp",
          p: [
            "Opplastede PDF-er behandles kun i serverens minne for å lage verifiseringsresultatet, som sendes rett tilbake til nettleseren din. Filen og de uttrukne dataene forkastes så snart svaret er sendt. De skrives aldri til disk, lagres ikke i noen database, logges ikke og brukes ikke til å trene modeller.",
            "Rettslig grunnlag: oppfyllelse av tjenesten du ber om (GDPR art. 6 nr. 1 bokstav b).",
          ],
        },
        {
          h: "Lisensnøkler",
          p: [
            "Når du aktiverer en lisens, lagres nøkkelen i nettleserens lokale lagring slik at du forblir innlogget som Pro. For å kontrollere nøkkelen sendes den til Polars lisenstjeneste. Du kan fjerne den når som helst i eksportvinduet.",
          ],
        },
        {
          h: "Betaling",
          p: [
            "Betalingen skjer på Polars sider. Polar Software, Inc. behandler betalings- og fakturaopplysningene dine som selvstendig behandlingsansvarlig etter sin egen personvernerklæring. Vi mottar bare det som trengs for å administrere abonnementet ditt.",
          ],
        },
        {
          h: "Kontaktskjema",
          p: [
            "Meldinger fra kontaktskjemaet leveres til vår e-postkasse av skjematjenesten Web3Forms (web3forms.com). Vi bruker navn, e-postadresse og melding bare til å svare deg, med grunnlag i vår berettigede interesse i å besvare henvendelser, og sletter dem når saken er avsluttet.",
          ],
        },
        {
          h: "Drift og serverlogger",
          p: [
            "Nettstedet driftes hos Vercel Inc. Når du besøker siden, behandles tekniske data som IP-adresse, tidspunkt og forespurt adresse kortvarig for å levere nettstedet og beskytte det mot misbruk (berettiget interesse, GDPR art. 6 nr. 1 bokstav f). Innholdet i forespørsler — også opplastede filer — logges ikke. Overføring til USA skjer på grunnlag av EUs standard personvernbestemmelser (SCC).",
            "Skrifttypene leveres fra vårt eget domene. Vi bruker ingen annonseverktøy.",
          ],
        },
        {
          h: "Statistikk (MMPboard)",
          p: [
            "Vi bruker MMPboard (mmpboard.com) til å telle sidevisninger, klikk på de viktigste knappene og noen få hendelser, som en fullført verifisering eller en aktivert lisens. Hendelsene inneholder aldri innhold fra kontoutskrifter, beløp, kontonumre eller lisensnøkler. Statistikken hjelper oss å forbedre tjenesten (berettiget interesse, GDPR art. 6 nr. 1 bokstav f).",
          ],
        },
        {
          h: "Dine rettigheter",
          p: [
            "Du har rett til innsyn, retting, sletting, begrensning, dataportabilitet og til å protestere. Skriv til {email}. Du kan også klage til en tilsynsmyndighet — i Polen er det presidenten for personvernkontoret (UODO), i Norge Datatilsynet.",
          ],
        },
      ],
    },
    terms: {
      title: "Vilkår for bruk",
      description: "Reglene for bruk av SaldoProof.",
      sections: [
        {
          h: "Tjenesten",
          p: [
            "SaldoProof gjør om digitale kontoutskrifter i PDF til CSV og XLSX og kontrollerer at saldoene henger matematisk sammen. Gratisversjonen gir fullt saldobevis og eksport av de 10 første radene. Betalte abonnementer gir full eksport.",
          ],
        },
        {
          h: "Ditt ansvar",
          p: [
            "Last bare opp kontoutskrifter du har rett til å behandle. Kontroller alltid resultatet før du bruker det i regnskapet. «Verifisert» betyr at de uttrukne tallene går opp — ikke at selve kontoutskriften er ekte eller fullstendig.",
          ],
        },
        {
          h: "Abonnementer",
          p: [
            "Pro (€29 per måned) og Firma (€99 per måned), eks. mva., selges og faktureres av Polar Software, Inc. som forhandler. Abonnementene fornyes månedlig og kan sies opp når som helst med virkning fra utløpet av inneværende periode. Lovfestede forbrukerrettigheter påvirkes ikke.",
          ],
        },
        { h: "Lisensnøkler", p: ["Lisensnøkler er personlige for kjøperen, eller for brukerne i et Firma-abonnement, og kan ikke deles offentlig eller videreselges."] },
        {
          h: "Tilgjengelighet og ansvar",
          p: [
            "Vi gjør vårt beste for at SaldoProof skal være nøyaktig og tilgjengelig, men tjenesten leveres «som den er». Så langt loven tillater, er ansvaret begrenset til forsett og grov uaktsomhet. Ufravikelig ansvar, også overfor forbrukere, berøres ikke.",
          ],
        },
        { h: "Lovvalg", p: ["Vilkårene er underlagt polsk rett. Ufravikelige forbrukerregler i landet der du bor, gjelder fortsatt."] },
      ],
    },
    cookies: {
      title: "Informasjonskapsler",
      description: "SaldoProof bruker ingen reklamekapsler.",
      sections: [
        {
          h: "Hva vi bruker",
          p: [
            "SaldoProof setter ingen informasjonskapsler for reklame. Til besøksstatistikk bruker vi MMPboard, som laster et lite skript fra mmpboard.com og registrerer sidevisninger og klikk. Se personvernerklæringen for detaljer.",
            "Aktiverer du en lisens, lagres nøkkelen i nettleserens lokale lagring. Den er nødvendig for funksjonen du har bedt om, og forlater aldri enheten din annet enn for å bli kontrollert.",
          ],
        },
        { h: "Tredjeparter", p: ["Når du åpner betalingen, sendes du til Polar, som kan sette de informasjonskapslene som trengs for sikker betaling, etter sine egne retningslinjer."] },
      ],
    },
  },
};
