import type { LocaleGuides } from "./types";

export const de: LocaleGuides = {
  ui: {
    hub: {
      slug: "ratgeber",
      name: "Ratgeber",
      title: "Ratgeber: Kontoauszug in Excel und CSV | SaldoProof",
      description:
        "Ratgeber für Steuerberater, Buchhalter und Finanzteams: Kontoauszüge von PDF in Excel und CSV umwandeln, in die Buchhaltung importieren, Salden prüfen.",
      h1: "Ratgeber: Kontoauszüge, Excel und geprüfte Zahlen",
      lead: "Praxisnahe Ratgeber für Steuerberater, Buchhalter und Finanzabteilungen, die die Umsätze eines Kontoauszugs in einer Tabelle oder Buchhaltungssoftware brauchen, ohne Abtippen und ohne Raten.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Ratgeber",
      cta: "Kontoauszug kostenlos umwandeln",
      ctaSecondary: "So funktioniert die Prüfung",
      ctaNote: "Kein Konto nötig. Das PDF wird im Arbeitsspeicher verarbeitet und nie gespeichert.",
      faqTitle: "Häufige Fragen",
      related: "Weitere Ratgeber",
      checkLink: "Prüfen, ob ein Kontoauszug aufgeht",
      accountantsLink: "So nutzen Steuerberater SaldoProof",
      proofTitle: "Die SaldoProof-Prüfung",
      proofBody:
        "Jeder laufende Saldo muss aus der Zeile darüber folgen, und der ganze Auszug muss aufgehen: Anfangssaldo + Gutschriften − Belastungen = Endsaldo, auf den Cent. Wird eine Zahl falsch gelesen, wird die Zeile markiert.",
      bottomTitle: "Mit dem eigenen Kontoauszug testen",
      bottomBody:
        "PDF hineinziehen und in Sekunden den Saldonachweis sehen. Die Prüfung ist kostenlos, die ersten 10 Zeilen lassen sich kostenlos als CSV oder Excel herunterladen.",
    },
    homeFaq: {
      title: "Häufige Fragen",
      items: [
        {
          q: "Wie wandle ich einen Kontoauszug von PDF in Excel um?",
          a: "Laden Sie den Kontoauszug als PDF aus dem Online-Banking herunter und ziehen Sie ihn in SaldoProof. Die Engine baut die Umsätze Zeile für Zeile nach, weist jeden Saldo nach und liefert eine XLSX-Datei mit echten Zahlen und Datumswerten sowie einem eigenen Prüfblatt.",
          link: { to: "excel", label: "Ansehen, was die Excel-Datei enthält" },
        },
        {
          q: "Kann ich mehrere Monate auf einmal prüfen?",
          a: "Ja. Wählen Sie alle PDFs gleichzeitig aus oder legen Sie sie ab, bis zu 24. SaldoProof beweist jeden Kontoauszug einzeln und danach die Kette zwischen ihnen: Jeder Endsaldo muss centgenau dem nächsten Anfangssaldo entsprechen, ohne fehlende Tage und auf demselben Konto. Ein fehlender oder veränderter Auszug wird genau dort sichtbar, wo die Kette reißt. Der Kettenbeweis ist kostenlos.",
        },
        {
          q: "Ist SaldoProof kostenlos?",
          a: "Die Prüfung ist kostenlos und ohne Konto: Sie erhalten den vollständigen Saldonachweis für alle Zeilen und können die ersten 10 Zeilen als CSV oder XLSX exportieren. Pro (29 € pro Monat) bietet unbegrenzte Zeilen und den vollen Export, Kanzlei (99 € pro Monat) 5 Plätze für Kanzleien.",
        },
        {
          q: "Werden meine Kontoauszüge gespeichert?",
          a: "Nein. Die PDFs werden im Arbeitsspeicher verarbeitet und verworfen, sobald die Antwort gesendet ist. Nichts wird auf die Festplatte geschrieben, protokolliert oder zum Training von Modellen verwendet.",
          link: { to: "privacy", label: "Datenschutzerklärung lesen" },
        },
        {
          q: "Nutzt SaldoProof KI oder OCR?",
          a: "Nein. Die Auslesung ist deterministisch: Jede Zahl wird anhand ihrer genauen Position auf der Seite aus der Textebene des PDFs gelesen. Dasselbe PDF liefert immer dasselbe Ergebnis, und der Saldonachweis zeigt, ob es stimmt.",
        },
        {
          q: "Welche Banken werden unterstützt?",
          a: "SaldoProof liest digitale Kontoauszüge mit Spalten für Buchungstag, Verwendungszweck und Betrag oder Soll/Haben, wie sie Sparkassen, Volksbanken, Deutsche Bank, Commerzbank und viele andere verwenden. Formate wie 1.250,50- und TT.MM.JJJJ werden erkannt. Finden wir die Spalten nicht, sagen wir das, statt zu raten.",
          link: { to: "contact", label: "Nach dem Format Ihrer Bank fragen" },
        },
        {
          q: "Kann SaldoProof eingescannte Kontoauszüge lesen?",
          a: "Noch nicht. SaldoProof liest PDFs aus dem Online-Banking, die eine Textebene haben. Ein Scan oder Foto enthält nur Pixel, und dann lehnen wir die Datei lieber ab, als zu raten.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "kontoauszug-in-excel-umwandeln",
      name: "Kontoauszug von PDF in Excel",
      title: "Kontoauszug PDF in Excel umwandeln – auf den Cent geprüft | SaldoProof",
      description:
        "Kontoauszüge von PDF in Excel umwandeln, mit echten Zahlen und Datumswerten und einem Saldonachweis für jede Zeile. Kostenlos testen, nichts wird gespeichert.",
      eyebrow: "PDF in Excel",
      h1: "Kontoauszug von PDF in Excel umwandeln, mit Nachweis, dass alles stimmt",
      lead: "Die meisten PDF-zu-Excel-Tools kopieren, was sie sehen, und überlassen Ihnen die Fehlersuche. SaldoProof baut die Umsätze aus dem Kontoauszug nach und weist sie nach: Jeder laufende Saldo wird gegen die Zeile darüber geprüft, und der ganze Auszug muss auf den Cent aufgehen.",
      sections: [
        {
          h: "Warum Copy-and-paste und gewöhnliche Konverter scheitern",
          p: [
            "Kontoauszüge sind zum Drucken gemacht, nicht zur Auswertung. Spalten verschieben sich von Seite zu Seite, Verwendungszwecke laufen über mehrere Zeilen, und Beträge stehen als 1.250,50- oder −1.250,50 da. Gewöhnliche PDF-Konverter lesen die Seite in Lesereihenfolge, sodass eine Belastung in der Haben-Spalte landen oder ein umbrochener Verwendungszweck zu einem eigenen Umsatz werden kann.",
            "Das Ergebnis sieht aus wie eine Tabelle, aber niemand kann sagen, ob es vollständig ist. Für Abstimmung, Prüfung oder einen Kreditantrag reicht das nicht.",
          ],
        },
        {
          h: "Das steckt in der Excel-Datei",
          p: ["Der XLSX-Export ist für die Buchhaltung gebaut, nicht nur zum Lesen:"],
          list: [
            "Echte Zahlen und Datumswerte, sodass SUMME, Filter und Pivot-Tabellen sofort funktionieren",
            "Getrennte Spalten für Soll, Haben und laufenden Saldo",
            "Mehrzeilige Verwendungszwecke werden korrekt zusammengeführt",
            "Ein Prüfblatt mit Anfangssaldo, Summen, Endsaldo und dem Ergebnis der Prüfung",
          ],
        },
        {
          h: "So funktioniert der Nachweis",
          p: [
            "SaldoProof liest jedes Wort der Seite mit seinen Koordinaten und verankert die Spalten an der Kopfzeile: Beträge an der rechten Kante, Text an der linken. Dann wird nachgerechnet. Druckt der Auszug einen laufenden Saldo, muss jede Zeile dem vorherigen Saldo plus oder minus ihrem Betrag entsprechen. Schließlich muss Anfangssaldo + Gutschriften − Belastungen den Endsaldo ergeben.",
            "Geht etwas nicht auf, sehen Sie genau, welche Zeile die Kette unterbricht und warum, etwa ein Vorzeichen in der falschen Spalte oder zwei vertauschte Ziffern.",
          ],
        },
      ],
      steps: {
        h: "In vier Schritten von PDF zu Excel",
        items: [
          "Kontoauszug als PDF aus dem Online-Banking herunterladen (nicht scannen oder abfotografieren).",
          "Das PDF auf der Startseite in SaldoProof ziehen.",
          "Den Prüfbericht lesen: Grün heißt, jeder Saldo ist nachgewiesen.",
          "Die Excel-Datei (XLSX) oder CSV herunterladen.",
        ],
      },
      faq: [
        {
          q: "Kann ich mehrseitige Kontoauszüge umwandeln?",
          a: "Ja. Auszüge bis 60 Seiten und 4,4 MB werden unterstützt, Überträge von Seite zu Seite werden erkannt. Der Nachweis umfasst alle Zeilen. Die kostenlose Version exportiert die ersten 10 Zeilen, Pro alle.",
        },
        {
          q: "Erkennt Excel die Zahlen als Zahlen?",
          a: "Ja. Die XLSX-Datei speichert Beträge als Zahlen und Datumswerte als Datum, sodass Sie unabhängig von den Spracheinstellungen in Excel sofort damit rechnen können.",
        },
        {
          q: "Was, wenn das Layout meiner Bank nicht erkannt wird?",
          a: "Dann erhalten Sie eine klare Meldung statt einer halb richtigen Tabelle. Schreiben Sie uns über die Kontaktseite, um welche Bank es geht, und wir prüfen, das Layout zu unterstützen.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "kontoauszug-pdf-in-csv",
      name: "Kontoauszug von PDF in CSV",
      title: "Kontoauszug PDF in CSV umwandeln – bereit für den Import | SaldoProof",
      description:
        "Kontoauszüge im PDF-Format in saubere CSV-Dateien für Buchhaltungssoftware oder Tabellen umwandeln. Jeder Saldo auf den Cent geprüft, nichts gespeichert.",
      eyebrow: "PDF in CSV",
      h1: "Kontoauszug von PDF in CSV, bereit für den Import",
      lead: "CSV ist das Format, das Buchhaltungssoftware, Skripte und BI-Tools erwarten. SaldoProof überführt die Umsätze aus dem Kontoauszug in eine saubere, einheitliche CSV-Datei und weist nach, dass die Daten mit den Salden der Bank übereinstimmen, bevor Sie auch nur eine Zeile importieren.",
      sections: [
        {
          h: "Eine CSV-Datei, die Sie nicht nachbearbeiten müssen",
          p: [
            "Jede Zeile ist ein Umsatz: Buchungstag, Wertstellung, falls die Bank sie angibt, Verwendungszweck, Referenz, Soll, Haben und laufender Saldo. Mehrzeilige Verwendungszwecke werden zusammengeführt, Seitenköpfe und Übertragszeilen entfernt, und Beträge aus Formaten wie 1.250,50- werden vereinheitlicht.",
          ],
          list: [
            "Semikolon als Trennzeichen und Dezimalkomma, wie deutsches Excel es erwartet",
            "Einheitliche Spalten, egal von welcher Bank",
            "UTF-8, damit ä, ö, ü und ß den Import überstehen",
          ],
        },
        {
          h: "Warum die Daten vor dem Import geprüft werden sollten",
          p: [
            "Sind die Umsätze erst in der Buchhaltung, ist eine fehlende Zeile oder ein vertauschtes Vorzeichen teuer zu finden. SaldoProof gibt keine CSV frei, die nicht mit Anfangs- und Endsaldo übereinstimmt, und zeigt genau die Zeile, die die Kette unterbricht.",
          ],
        },
        {
          h: "CSV oder Excel?",
          p: [
            "CSV für den Import in Buchhaltungssoftware, Datenbanken und Skripte. XLSX, wenn ein Mensch mit den Zahlen weiterarbeitet oder das Prüfblatt als Dokumentation dabei sein soll.",
          ],
        },
      ],
      steps: {
        h: "Von PDF zu CSV",
        items: [
          "Den originalen Kontoauszug als PDF aus dem Online-Banking herunterladen.",
          "In SaldoProof ziehen und auf den Nachweis warten (meist wenige Sekunden).",
          "Prüfen, dass der Bericht Auf den Cent geprüft anzeigt.",
          "Die CSV-Datei herunterladen und dort importieren, wo Sie sie brauchen.",
        ],
      },
      faq: [
        {
          q: "Welches Trennzeichen nutzt die CSV-Datei?",
          a: "Semikolon und Dezimalkomma, so wie es deutsches Excel erwartet. Manche Buchhaltungsprogramme verlangen einen anderen Aufbau. Prüfen Sie daher vor dem Import, was Ihre Software akzeptiert.",
        },
        {
          q: "Werden Fremdwährungskonten unterstützt?",
          a: "Ja. EUR, CHF, GBP, USD, PLN, die skandinavischen Kronen und weitere Währungen werden erkannt, die Währung wird aus dem Auszug oder der IBAN gelesen.",
        },
        {
          q: "Gibt es eine API?",
          a: "Die Prüf-Engine läuft hinter einem einfachen HTTP-Endpunkt. Wenn Sie viele Auszüge automatisiert verarbeiten möchten, melden Sie sich über die Kontaktseite.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "steuerberater-buchhaltung",
      name: "Für Steuerberater und Buchhalter",
      title: "Kontoauszüge in Excel für Steuerberater und Kanzleien | SaldoProof",
      description:
        "Schluss mit dem Abtippen von Mandanten-Kontoauszügen. SaldoProof wandelt PDFs in Excel und CSV um und weist jeden Saldo nach, prüfungssicher dokumentiert.",
      eyebrow: "Für Kanzleien",
      h1: "Kontoauszüge in Excel, gebaut für Steuerberater und Buchhalter",
      lead: "Mandanten schicken PDFs. Ihre Software braucht Umsätze. SaldoProof schließt die Lücke mit einer Auslesung, die sich prüfen lässt: jede Zahl deterministisch gelesen, jeder Saldo nachgewiesen, und ein Prüfblatt für die Arbeitspapiere.",
      sections: [
        {
          h: "Typische Situationen",
          list: [
            "Jahresabschluss, wenn der Mandant für ein Konto ohne Bankanbindung nur PDF-Auszüge hat",
            "Nachbuchen rückständiger Monate bei einem neuen Mandanten",
            "Konten bei ausländischen Banken, die Ihre Software nicht abrufen kann",
            "Due Diligence und Prüfung, wenn die Vollständigkeit nachgewiesen werden muss",
          ],
          p: [],
        },
        {
          h: "Dokumentiert, nicht nur umgewandelt",
          p: [
            "Jeder Excel-Export enthält ein Prüfblatt: Anfangssaldo, Summe Haben, Summe Soll, berechneter und ausgewiesener Endsaldo sowie die Differenz (null, wenn alles geprüft ist). Zur Akte genommen, dokumentiert sich die Abstimmung selbst.",
            "Geht ein Auszug nicht auf, sagt SaldoProof das und zeigt die Zeile. Das ist oft das erste Anzeichen für eine fehlende Seite oder ein bearbeitetes PDF.",
          ],
        },
        {
          h: "Datenschutz, den Mandanten akzeptieren",
          p: [
            "Die Auszüge werden im Arbeitsspeicher verarbeitet und sofort verworfen. Nichts wird gespeichert, protokolliert oder zum Training von Modellen verwendet, und ein Konto ist nicht nötig. Das lässt sich Mandanten und im Verzeichnis von Verarbeitungstätigkeiten nach DSGVO leicht erklären.",
          ],
        },
      ],
      steps: {
        h: "Tarife für Kanzleien",
        items: [
          "Kostenlos: vollständige Prüfung jedes Auszugs und Export von 10 Zeilen, ohne Konto.",
          "Pro, 29 € pro Monat: unbegrenzte Zeilen, voller CSV- und XLSX-Export und Abweichungsbericht je Zeile.",
          "Kanzlei, 99 € pro Monat: alles aus Pro mit 5 Plätzen, bevorzugte Unterstützung neuer Bank-Layouts und Rechnung mit EU-Umsatzsteuer.",
        ],
      },
      faq: [
        {
          q: "Kann die ganze Kanzlei ein Abo nutzen?",
          a: "Der Kanzlei-Tarif umfasst 5 Plätze. Der Lizenzschlüssel wird in jedem Browser aktiviert, der ihn nutzen soll.",
        },
        {
          q: "Ersetzt das den Bankabruf in DATEV?",
          a: "Nein. Nutzen Sie den Bankabruf, wo er möglich ist. SaldoProof ist für die Fälle gedacht, in denen nur ein PDF vorliegt, und um nachzuweisen, dass PDF und Tabelle dasselbe aussagen.",
        },
        {
          q: "Schließen Sie einen Auftragsverarbeitungsvertrag ab?",
          a: "Da keine Kontodaten gespeichert werden, findet kaum Verarbeitung statt. Schreiben Sie uns, wenn Ihre Kanzlei einen AV-Vertrag benötigt.",
        },
      ],
    },
    {
      key: "check",
      slug: "kontoauszug-pruefen",
      name: "Kontoauszug auf Fehler prüfen",
      title: "Kontoauszug prüfen: echt, fehlerfrei oder bearbeitet? | SaldoProof",
      description:
        "Prüfen, ob ein Kontoauszug im PDF-Format aufgeht: SaldoProof weist jeden laufenden Saldo nach und markiert die Zeile, in der ein Betrag falsch gelesen oder geändert wurde.",
      eyebrow: "Prüfung",
      h1: "Prüfen, ob ein Kontoauszug aufgeht",
      lead: "Ein Kontoauszug ist ein geschlossenes System: Anfangssaldo plus alle Umsätze muss den Endsaldo ergeben. SaldoProof prüft genau das, Zeile für Zeile, und zeigt, wo der Auszug nicht mehr aufgeht.",
      sections: [
        {
          h: "Was die Prüfung erkennt",
          list: [
            "Einen geänderten Betrag, bei dem die Salden nicht angepasst wurden",
            "Vertauschte Ziffern, etwa 1.520 statt 1.250 (die Differenz ist durch 9 teilbar)",
            "Ein Vorzeichen in der falschen Spalte: eine Belastung als Gutschrift",
            "Fehlende Zeilen oder eine fehlende Seite zwischen zwei Salden",
            "Eine IBAN mit ungültiger Prüfziffer",
          ],
          p: [],
        },
        {
          h: "Was sie nicht beweisen kann",
          p: [
            "SaldoProof prüft, ob der Auszug rechnerisch schlüssig ist. Wer jeden Saldo perfekt neu berechnet, kann eine schlüssige Fälschung erstellen. Bei Entscheidungen, die von der Echtheit abhängen, etwa bei Vermietung oder Kredit, sollten Sie den Auszug zusätzlich direkt von der Bank anfordern.",
            "So eingesetzt ist die Prüfung ein schneller erster Filter: Die meisten bearbeiteten PDFs wurden an einer Stelle geändert, und eine Stelle genügt, um die Kette zu unterbrechen.",
          ],
        },
        {
          h: "Mit einem manipulierten Beispiel ausprobieren",
          p: [
            "Auf der Startseite können Sie einen fiktiven Kontoauszug laden, in dem eine Ziffer geändert wurde. SaldoProof markiert genau diese Zeile, zeigt den erwarteten Saldo und die Differenz und erklärt die wahrscheinliche Ursache.",
          ],
        },
      ],
      faq: [
        {
          q: "Wer nutzt das?",
          a: "Steuerberater und Wirtschaftsprüfer, Vermieter und Kreditgeber, die Kontoauszüge als PDF erhalten, und Finanzteams, die Auszüge vor dem Import prüfen.",
        },
        {
          q: "Ist die Prüfung kostenlos?",
          a: "Ja. Der vollständige Saldonachweis ist für jeden Auszug kostenlos, ohne Konto.",
        },
        {
          q: "Wird der Auszug nach der Prüfung gespeichert?",
          a: "Nein. Er wird im Arbeitsspeicher verarbeitet und verworfen, sobald das Ergebnis gesendet ist.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "kontoauszug-datev-lexoffice-importieren",
      name: "Import in Lexware Office, sevDesk und DATEV",
      title: "PDF-Kontoauszug in Lexware Office oder DATEV importieren | SaldoProof",
      description:
        "Nur ein PDF vom Kontoauszug? In eine geprüfte CSV umwandeln und sehen, welche Spalten Lexware Office (lexoffice), sevDesk und DATEV für den Import brauchen.",
      eyebrow: "Import in die Buchhaltung",
      h1: "PDF-Kontoauszüge in Lexware Office, sevDesk oder DATEV importieren",
      lead: "Wenn für ein Konto kein Bankabruf eingerichtet ist oder Sie Umsätze aus der Zeit davor brauchen, haben Sie oft nur das PDF. SaldoProof macht daraus geprüfte Excel- und CSV-Dateien. Hier sehen Sie, was die Programme erwarten und was Sie vor dem Import anpassen müssen.",
      sections: [
        {
          h: "So ist die Datei von SaldoProof aufgebaut",
          p: [
            "SaldoProof verbindet sich nicht mit Ihrer Buchhaltungssoftware. Sie erhalten eine CSV- oder Excel-Datei mit den Spalten Date, Value date, Description, Reference, Debit, Credit, Balance und Row verified. Die CSV nutzt Semikolon, Dezimalkomma und Datumsangaben als TT.MM.JJJJ.",
            "Verlangt der Import einen Betrag mit Vorzeichen, öffnen Sie die Excel-Datei, ergänzen eine Spalte mit der Formel =F2-E2 und kopieren sie nach unten. Eingänge werden positiv, Ausgänge negativ.",
          ],
        },
        {
          h: "Was die Programme erwarten",
          p: [
            "Stand Dezember 2026. Formate ändern sich, vergleichen Sie daher mit der Hilfeseite des Programms.",
          ],
          list: [
            "Lexware Office (früher lexoffice): CSV mit frei zuordenbaren Spalten. Soll und Haben dürfen getrennt sein, das Datum steht als TT.MM.JJJJ. Pflicht ist auch Auftraggeber oder Empfänger. Diese Spalte ergänzen Sie in Excel. Nur Beträge in Euro.",
            "sevDesk: CSV mit Spaltenzuordnung und einem Betrag mit Vorzeichen. Legen Sie den Aufbau vor dem ersten Import fest.",
            "DATEV: erwartet beim Textimport einen fest vorgegebenen Spaltenaufbau. Die CSV von SaldoProof passt nicht unverändert. Klären Sie das Format vorab mit Ihrer Kanzlei.",
          ],
        },
        {
          h: "Tipps für einen sauberen Import",
          p: [],
          list: [
            "Bietet die Bank eine CAMT- oder CSV-Datei an, nutzen Sie diese für DATEV",
            "Spalten, die der Import nicht braucht, nicht zuordnen oder löschen",
            "Mit einem kurzen Zeitraum beginnen und den Endsaldo mit dem Prüfblatt vergleichen",
            "Die ursprüngliche XLSX-Datei mit Prüfblatt als Dokumentation aufbewahren",
          ],
        },
      ],
      steps: {
        h: "Vom PDF in die Buchhaltung",
        items: [
          "Den Auszug in SaldoProof umwandeln und prüfen, dass er nachgewiesen ist.",
          "Die Excel-Datei herunterladen und fehlende Spalten ergänzen.",
          "Als CSV speichern und im Umsatz-Import der Software auswählen.",
          "Die Spalten zuordnen und nach dem Import den Endsaldo kontrollieren.",
        ],
      },
      faq: [
        {
          q: "Gibt es eine direkte Schnittstelle zu DATEV?",
          a: "Nein. Sie laden eine CSV- oder XLSX-Datei herunter. So erhalten Dritte keinen Zugriff auf Ihre Buchhaltung.",
        },
        {
          q: "Erstellt SaldoProof MT940- oder CAMT-Dateien?",
          a: "CAMT.053 ja, MT940 nein. Die CAMT.053-Datei ist in Pro und Kanzlei enthalten und wird nur erstellt, wenn alle Salden aufgehen. Sie ist als Umwandlung aus einer PDF gekennzeichnet, deshalb kann ein Programm sie ablehnen. In DATEV, Lexware Office und sevDesk haben wir sie nicht getestet.",
        },
      ],
    },
    {
      key: "bank-sparkasse",
      slug: "sparkasse-kontoauszug-in-excel",
      name: "Sparkasse: Kontoauszug in Excel",
      title: "Sparkasse Kontoauszug in Excel und CSV umwandeln | SaldoProof",
      description:
        "Sparkassen-Kontoauszüge im PDF-Format in Excel und CSV umwandeln, mit Saldonachweis auf den Cent. Für Kanzleien, Unternehmen und Privatpersonen.",
      eyebrow: "Sparkasse",
      h1: "Sparkassen-Kontoauszug von PDF in Excel umwandeln",
      lead: "Sparkassen stellen Kontoauszüge im elektronischen Postfach als PDF bereit. SaldoProof wandelt sie in Excel und CSV um und prüft, dass jeder Umsatz und jeder Saldo stimmt, damit Sie die Zahlen sicher in Buchhaltung und Abstimmung verwenden können.",
      sections: [
        {
          h: "So erhalten Sie den Kontoauszug als PDF",
          p: [
            "Melden Sie sich im Online-Banking Ihrer Sparkasse an und öffnen Sie das elektronische Postfach, in dem die Kontoauszüge abgelegt werden. Laden Sie den Auszug für den gewünschten Zeitraum als PDF herunter und verwenden Sie die Datei unverändert. Ein eingescannter Auszug vom Kontoauszugsdrucker hat keine Textebene und kann nicht gelesen werden.",
          ],
        },
        {
          h: "Geprüft, nicht nur kopiert",
          p: [
            "SaldoProof verankert die Spalten an der Kopfzeile, sodass eine Belastung nie in die Haben-Spalte rutscht. Beträge mit nachgestelltem Minus wie 1.250,50- und Buchungstage wie 15.10.2026 werden korrekt gelesen, Übertragszeilen zwischen den Seiten werden erkannt.",
            "Am Ende muss alter Kontostand + Gutschriften − Belastungen den neuen Kontostand ergeben, auf den Cent. Gibt es eine Abweichung, sehen Sie die Zeile und die wahrscheinliche Ursache.",
          ],
        },
        {
          h: "Für alle Sparkassen",
          p: [
            "Die rund 340 Sparkassen in Deutschland nutzen weitgehend ähnliche Auszugsformate, ebenso viele Volks- und Raiffeisenbanken. Erhalten Sie trotzdem die Meldung, dass die Spalten nicht gefunden wurden, schreiben Sie uns, und wir sehen uns das Layout an.",
          ],
        },
      ],
      faq: [
        {
          q: "Steht SaldoProof in Verbindung mit der Sparkasse?",
          a: "Nein. SaldoProof ist ein unabhängiges Werkzeug, das den Kontoauszug liest, den Sie selbst heruntergeladen haben. Sparkasse ist eine Marke des Deutschen Sparkassen- und Giroverbands.",
        },
        {
          q: "Warum nicht einfach den CSV-Export aus dem Online-Banking?",
          a: "Der Umsatzexport im Online-Banking reicht oft nur einige Monate zurück und enthält nicht immer Anfangs- und Endsaldo. Der Kontoauszug ist das verbindliche Dokument, und SaldoProof weist nach, dass Ihre Tabelle genau ihm entspricht.",
        },
        {
          q: "Wird der Kontoauszug gespeichert?",
          a: "Nein. Er wird im Arbeitsspeicher verarbeitet und verworfen, sobald das Ergebnis gesendet ist.",
        },
      ],
    },
    {
      key: "bank-deutsche-bank",
      slug: "deutsche-bank-kontoauszug-in-excel",
      name: "Deutsche Bank: Kontoauszug in Excel",
      title: "Deutsche Bank Kontoauszug in Excel und CSV | SaldoProof",
      description:
        "Kontoauszüge der Deutschen Bank (PDF) in Excel und CSV für die Buchhaltung umwandeln. Jeder Saldo auf den Cent geprüft, nichts wird gespeichert.",
      eyebrow: "Deutsche Bank",
      h1: "Kontoauszug der Deutschen Bank von PDF in Excel",
      lead: "Sie brauchen die Umsätze eines Kontoauszugs der Deutschen Bank in Excel oder in der Buchhaltung, etwa für den Jahresabschluss oder ein Konto ohne Bankabruf? SaldoProof liest das PDF aus dem Online-Banking, baut die Umsätze nach und weist nach, dass die Salden stimmen.",
      sections: [
        {
          h: "So erhalten Sie den Kontoauszug als PDF",
          p: [
            "Melden Sie sich im Online-Banking der Deutschen Bank an, wählen Sie das Konto und öffnen Sie das Postfach oder die Dokumentenablage mit den Kontoauszügen. Laden Sie den gewünschten Zeitraum als PDF herunter. Verwenden Sie die Originaldatei: Ein gescannter oder fotografierter Auszug hat keine Textebene.",
          ],
        },
        {
          h: "Was SaldoProof mit dem Auszug macht",
          p: [
            "Die Engine findet die Spalten für Buchungstag, Wertstellung, Verwendungszweck, Soll und Haben oder Betrag sowie Saldo, unabhängig von ihrer Position auf der Seite. Beträge im deutschen Format wie 12.450,00 werden korrekt gelesen.",
            "Druckt der Auszug einen Saldo je Zeile, wird jede Zeile nachgewiesen. Gibt es nur alten und neuen Kontostand, wird die Summe nachgewiesen: alter Kontostand + Gutschriften − Belastungen = neuer Kontostand.",
          ],
        },
        {
          h: "Einsatzbereiche",
          list: [
            "Jahresabschluss und Abstimmung des Bankkontos",
            "Nachbuchen eines zurückliegenden Zeitraums",
            "Nachweise für Bank, Wirtschaftsprüfer oder Finanzamt",
            "Budget und Auswertung in Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Steht SaldoProof in Verbindung mit der Deutschen Bank?",
          a: "Nein. SaldoProof ist ein unabhängiges Werkzeug, das den Kontoauszug liest, den Sie selbst heruntergeladen haben. Deutsche Bank ist eine Marke der Deutsche Bank AG.",
        },
        {
          q: "Was, wenn mein Auszug nicht gelesen wird?",
          a: "Banken ändern ihre Layouts gelegentlich. Wenn die Meldung erscheint, dass die Spalten nicht gefunden wurden, schreiben Sie uns über die Kontaktseite, und wir priorisieren das Layout.",
        },
        {
          q: "Funktioniert das auch für Geschäftskonten?",
          a: "Ja. Privat- und Geschäftskonten funktionieren, solange das PDF digital aus dem Online-Banking stammt.",
        },
      ],
    },
  ],
};
