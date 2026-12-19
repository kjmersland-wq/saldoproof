import type { LegalDictionary } from "@/lib/legal";

export const legalDe: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof wird von {name} entwickelt und betrieben, einem unabhängigen Softwareentwickler in Polen.",
    payments: "Zahlungen, Rechnungen und Umsatzsteuer wickelt Polar Software, Inc. als Merchant of Record ab.",
    links: { imprint: "Impressum", privacy: "Datenschutzerklärung", terms: "Nutzungsbedingungen", cookies: "Cookies" },
  },
  updated: "Stand: {date}",
  addressLabel: "Anschrift",
  docs: {
    imprint: {
      title: "Impressum",
      description: "Wer SaldoProof betreibt und wie Sie uns erreichen.",
      sections: [
        {
          h: "Diensteanbieter",
          p: [
            "SaldoProof (saldoproof.com) wird von {name} entwickelt und betrieben, einer Privatperson, die als unabhängiger Softwareentwickler in Polen tätig ist.",
            "E-Mail: {email}",
          ],
        },
        {
          h: "Verkauf und Rechnungsstellung",
          p: [
            "Kostenpflichtige Tarife verkauft Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA) als Merchant of Record. Polar wickelt die Zahlung ab, stellt Rechnungen aus und führt die Umsatzsteuer ab. Für Ihren Kauf gelten die Käuferbedingungen von Polar.",
          ],
        },
        {
          h: "Haftungshinweis",
          p: [
            "SaldoProof prüft, ob die Zahlen eines Kontoauszugs rechnerisch schlüssig sind. Es handelt sich nicht um eine Prüfungs-, Buchhaltungs- oder Rechtsdienstleistung; das Ergebnis ersetzt nicht Ihre eigene fachliche Kontrolle.",
          ],
        },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Wie SaldoProof mit Ihren Daten umgeht – kurz gesagt: Ihre Kontoauszüge werden nie gespeichert.",
      sections: [
        { h: "Verantwortlicher", p: ["Verantwortlicher im Sinne der DSGVO ist {name}, Polen. Fragen und Anliegen: {email}."] },
        {
          h: "Hochgeladene Kontoauszüge",
          p: [
            "Hochgeladene PDF-Dateien werden ausschließlich im Arbeitsspeicher des Servers verarbeitet, um das Prüfergebnis zu erstellen, das direkt an Ihren Browser zurückgeht. Datei und extrahierte Daten werden verworfen, sobald die Antwort gesendet ist. Sie werden weder auf einen Datenträger geschrieben noch in einer Datenbank gespeichert, protokolliert oder zum Training von Modellen verwendet.",
            "Rechtsgrundlage: Erbringung des von Ihnen angeforderten Dienstes (Art. 6 Abs. 1 lit. b DSGVO).",
          ],
        },
        {
          h: "Lizenzschlüssel",
          p: [
            "Wenn Sie eine Lizenz aktivieren, wird der Schlüssel im lokalen Speicher (localStorage) Ihres Browsers abgelegt, damit die Freischaltung erhalten bleibt. Zur Prüfung wird der Schlüssel an den Lizenzdienst von Polar übermittelt. Sie können ihn jederzeit im Export-Dialog entfernen.",
          ],
        },
        {
          h: "Zahlungen",
          p: [
            "Der Bezahlvorgang findet auf den Seiten von Polar statt. Polar Software, Inc. verarbeitet Ihre Zahlungs- und Rechnungsdaten als eigenständiger Verantwortlicher nach seiner eigenen Datenschutzerklärung. Wir erhalten nur die Angaben, die zur Verwaltung Ihres Abonnements nötig sind.",
          ],
        },
        {
          h: "Kontaktformular",
          p: [
            "Nachrichten aus dem Kontaktformular werden über den Formulardienst Web3Forms (web3forms.com) an unser Postfach zugestellt. Name, E-Mail-Adresse und Nachricht verwenden wir ausschließlich zur Beantwortung, auf Grundlage unseres berechtigten Interesses an der Bearbeitung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO), und löschen sie nach Abschluss der Anfrage.",
          ],
        },
        {
          h: "Hosting und Server-Logs",
          p: [
            "Die Website wird bei Vercel Inc. gehostet. Beim Aufruf werden technische Daten wie IP-Adresse, Zeitpunkt und angeforderte URL kurzzeitig verarbeitet, um die Website auszuliefern und vor Missbrauch zu schützen (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Anfrageinhalte – einschließlich hochgeladener Dateien – werden nicht protokolliert. Übermittlungen in die USA erfolgen auf Grundlage der EU-Standardvertragsklauseln.",
            "Schriften werden von unserer eigenen Domain ausgeliefert. Wir setzen keine Werbe-Werkzeuge ein.",
          ],
        },
        {
          h: "Statistik (MMPboard)",
          p: [
            "Wir nutzen MMPboard (mmpboard.com), um Seitenaufrufe, Klicks auf die wichtigsten Schaltflächen und einige Ereignisse zu zählen, etwa eine abgeschlossene Prüfung oder eine aktivierte Lizenz. Diese Ereignisse enthalten niemals Inhalte von Kontoauszügen, Beträge, Kontonummern oder Lizenzschlüssel. Die Statistik hilft uns, den Dienst zu verbessern (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).",
          ],
        },
        {
          h: "Ihre Rechte",
          p: [
            "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Schreiben Sie an {email}. Zudem können Sie sich bei einer Aufsichtsbehörde beschweren – in Polen beim Präsidenten des Amtes für den Schutz personenbezogener Daten (UODO) oder bei der Aufsichtsbehörde Ihres Wohnsitzes.",
          ],
        },
      ],
    },
    terms: {
      title: "Nutzungsbedingungen",
      description: "Die Regeln für die Nutzung von SaldoProof.",
      sections: [
        {
          h: "Leistung",
          p: [
            "SaldoProof wandelt digitale Kontoauszüge im PDF-Format in CSV und XLSX um und prüft die rechnerische Schlüssigkeit der Salden. Der kostenlose Tarif umfasst den vollständigen Saldonachweis und den Export der ersten 10 Zeilen. Kostenpflichtige Tarife schalten den Vollexport frei.",
          ],
        },
        {
          h: "Ihre Verantwortung",
          p: [
            "Laden Sie nur Kontoauszüge hoch, die Sie verarbeiten dürfen. Prüfen Sie das Ergebnis stets, bevor Sie es in der Buchhaltung verwenden. „Geprüft“ bedeutet, dass die extrahierten Zahlen aufgehen – nicht, dass der Kontoauszug selbst echt oder vollständig ist.",
          ],
        },
        {
          h: "Abonnements",
          p: [
            "Pro (29 € pro Monat) und Kanzlei (99 € pro Monat), jeweils zzgl. USt., werden von Polar Software, Inc. als Merchant of Record verkauft und abgerechnet. Abonnements verlängern sich monatlich und sind jederzeit zum Ende des laufenden Zeitraums kündbar. Gesetzliche Verbraucherrechte bleiben unberührt.",
          ],
        },
        { h: "Lizenzschlüssel", p: ["Lizenzschlüssel gelten nur für den Käufer bzw. die Arbeitsplätze eines Kanzlei-Tarifs und dürfen weder öffentlich geteilt noch weiterverkauft werden."] },
        {
          h: "Verfügbarkeit und Haftung",
          p: [
            "Wir setzen alles daran, dass SaldoProof korrekt und verfügbar ist; der Dienst wird jedoch ohne Gewähr bereitgestellt. Soweit gesetzlich zulässig, ist die Haftung auf Vorsatz und grobe Fahrlässigkeit beschränkt. Zwingende Haftung, auch gegenüber Verbrauchern, bleibt unberührt.",
          ],
        },
        { h: "Anwendbares Recht", p: ["Es gilt polnisches Recht. Zwingende Verbraucherschutzvorschriften Ihres Wohnsitzstaates bleiben anwendbar."] },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof verwendet keine Werbe-Cookies.",
      sections: [
        {
          h: "Was wir verwenden",
          p: [
            "SaldoProof setzt keine Cookies zu Werbezwecken. Für die Besucherstatistik nutzen wir MMPboard; dabei wird ein kleines Skript von mmpboard.com geladen, das Seitenaufrufe und Klicks erfasst. Einzelheiten finden Sie in der Datenschutzerklärung.",
            "Wenn Sie eine Lizenz aktivieren, wird der Schlüssel im lokalen Speicher Ihres Browsers abgelegt. Er ist für die angeforderte Funktion unbedingt erforderlich und verlässt Ihr Gerät nur zur Prüfung.",
          ],
        },
        { h: "Drittanbieter", p: ["Wenn Sie zur Zahlung wechseln, gelangen Sie zu Polar. Polar kann die für eine sichere Zahlung erforderlichen Cookies nach eigener Richtlinie setzen."] },
      ],
    },
  },
};
