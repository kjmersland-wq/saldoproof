import type { LocaleGuides } from "./types";

export const pl: LocaleGuides = {
  ui: {
    hub: {
      slug: "poradniki",
      name: "Poradniki",
      title: "Poradniki: wyciąg bankowy do Excela, CSV i księgowości | SaldoProof",
      description:
        "Poradniki dla księgowych i biur rachunkowych: wyciąg bankowy z PDF do Excela i CSV, import do programu księgowego i kontrola sald.",
      h1: "Poradniki: wyciągi bankowe, Excel i zweryfikowane dane",
      lead: "Praktyczne poradniki dla księgowych, biur rachunkowych i działów finansowych, które potrzebują operacji z wyciągu bankowego w arkuszu kalkulacyjnym lub programie księgowym, bez przepisywania i bez zgadywania.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Poradniki",
      cta: "Przekonwertuj wyciąg za darmo",
      ctaSecondary: "Jak działa weryfikacja",
      ctaNote: "Bez zakładania konta. PDF jest przetwarzany w pamięci i nigdy nie jest zapisywany.",
      faqTitle: "Najczęściej zadawane pytania",
      related: "Więcej poradników",
      checkLink: "Sprawdź, czy wyciąg się zgadza",
      accountantsLink: "Jak biura rachunkowe używają SaldoProof",
      proofTitle: "Kontrola SaldoProof",
      proofBody:
        "Każde saldo bieżące musi wynikać z wiersza powyżej, a cały wyciąg musi się bilansować: saldo początkowe + uznania − obciążenia = saldo końcowe, co do grosza. Jeśli jedna liczba zostanie odczytana błędnie, wiersz jest oznaczany.",
      bottomTitle: "Wypróbuj na własnym wyciągu",
      bottomBody:
        "Upuść plik PDF i zobacz dowód salda w kilka sekund. Weryfikacja jest bezpłatna, a pierwsze 10 wierszy można pobrać za darmo jako CSV lub Excel.",
    },
    homeFaq: {
      title: "Najczęściej zadawane pytania",
      items: [
        {
          q: "Jak przekonwertować wyciąg bankowy z PDF do Excela?",
          a: "Pobierz wyciąg jako PDF z bankowości internetowej i upuść go w SaldoProof. Silnik odtwarza operacje wiersz po wierszu, udowadnia każde saldo i pozwala pobrać plik XLSX z prawdziwymi liczbami i datami oraz osobnym arkuszem weryfikacji.",
          link: { to: "excel", label: "Zobacz, co zawiera plik Excel" },
        },
        {
          q: "Czy mogę zweryfikować kilka miesięcy naraz?",
          a: "Tak. Wybierz lub upuść wszystkie pliki PDF naraz, maksymalnie 24. SaldoProof udowadnia każdy wyciąg osobno, a następnie ciągłość między nimi: każde saldo końcowe musi być równe następnemu saldu początkowemu co do grosza, bez brakujących dni i na tym samym rachunku. Brakujący lub zmieniony wyciąg widać dokładnie tam, gdzie ciągłość się urywa. Dowód ciągłości jest bezpłatny.",
        },
        {
          q: "Czy SaldoProof jest bezpłatny?",
          a: "Weryfikacja jest bezpłatna i nie wymaga konta: otrzymujesz pełny dowód salda dla wszystkich wierszy i możesz wyeksportować pierwsze 10 wierszy jako CSV lub XLSX. Pro (29 € miesięcznie) to nielimitowana liczba wierszy i pełny eksport. Biuro (99 € miesięcznie) to 5 stanowisk dla biur rachunkowych.",
        },
        {
          q: "Czy moje wyciągi są przechowywane?",
          a: "Nie. Pliki PDF są przetwarzane w pamięci i usuwane zaraz po wysłaniu odpowiedzi. Nic nie jest zapisywane na dysku, logowane ani używane do trenowania modeli.",
          link: { to: "privacy", label: "Przeczytaj politykę prywatności" },
        },
        {
          q: "Czy SaldoProof używa AI lub OCR?",
          a: "Nie. Odczyt jest deterministyczny: każda liczba jest pobierana z warstwy tekstowej PDF według jej dokładnego położenia na stronie. Ten sam PDF zawsze daje ten sam wynik, a dowód salda pokazuje, czy jest poprawny.",
        },
        {
          q: "Które banki są obsługiwane?",
          a: "SaldoProof odczytuje cyfrowe wyciągi z kolumnami daty, opisu i kwoty lub obciążeń/uznań, jakich używają polskie banki, takie jak PKO BP, mBank, Pekao czy Santander Bank Polska. Obsługuje formaty 1 250,50 i DD.MM.RRRR. Jeśli nie znajdziemy kolumn, powiemy o tym zamiast zgadywać.",
          link: { to: "contact", label: "Zapytaj o format swojego banku" },
        },
        {
          q: "Czy można wczytać zeskanowany wyciąg?",
          a: "Jeszcze nie. SaldoProof odczytuje pliki PDF pobrane z bankowości internetowej, które mają warstwę tekstową. Skan lub zdjęcie zawiera tylko piksele, a wtedy wolimy odrzucić plik niż zgadywać.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "wyciag-bankowy-do-excela",
      name: "Wyciąg bankowy z PDF do Excela",
      title: "Wyciąg bankowy z PDF do Excela – sprawdzony co do grosza | SaldoProof",
      description:
        "Zamień wyciąg bankowy z PDF na Excel z prawdziwymi liczbami i datami oraz dowodem salda, że każdy wiersz się zgadza. Za darmo, nic nie jest zapisywane.",
      eyebrow: "PDF do Excela",
      h1: "Wyciąg bankowy z PDF do Excela, z dowodem, że liczby się zgadzają",
      lead: "Większość konwerterów PDF do Excela kopiuje to, co widzi, a błędy musisz znaleźć sam. SaldoProof odtwarza operacje z wyciągu i je udowadnia: każde saldo bieżące jest sprawdzane względem wiersza powyżej, a cały wyciąg musi się zbilansować co do grosza.",
      sections: [
        {
          h: "Dlaczego kopiuj-wklej i zwykłe konwertery zawodzą",
          p: [
            "Wyciągi bankowe są projektowane do druku, a nie do analizy. Kolumny przesuwają się między stronami, opisy łamią się na dwie linie, a kwoty zapisuje się jako 1 250,50 lub -1 250,50. Zwykłe konwertery PDF czytają stronę w kolejności czytania, więc obciążenie może trafić do kolumny uznań, a złamany opis staje się osobną operacją.",
            "Wynik wygląda jak arkusz, ale nikt nie wie, czy jest kompletny. Do uzgodnień, badania sprawozdań czy wniosku kredytowego to za mało.",
          ],
        },
        {
          h: "Co dostajesz w pliku Excel",
          p: ["Eksport XLSX jest przygotowany do pracy księgowej, a nie tylko do czytania:"],
          list: [
            "Prawdziwe liczby i daty, więc SUMA, filtry i tabele przestawne działają od razu",
            "Osobne kolumny obciążeń, uznań i salda bieżącego",
            "Opisy łamane przez bank na kilka linii są poprawnie łączone",
            "Arkusz weryfikacji z saldem początkowym, sumami, saldem końcowym i wynikiem kontroli",
          ],
        },
        {
          h: "Jak działa dowód",
          p: [
            "SaldoProof odczytuje każde słowo na stronie wraz ze współrzędnymi i zakotwicza kolumny w wierszu nagłówka: kwoty według prawej krawędzi, tekst według lewej. Następnie sprawdza rachunek. Jeśli wyciąg zawiera saldo po każdej operacji, każdy wiersz musi równać się poprzedniemu saldu plus lub minus kwota. Na koniec saldo początkowe + uznania − obciążenia musi równać się saldu końcowemu.",
            "Jeśli coś się nie zgadza, widzisz dokładnie, który wiersz przerywa łańcuch i dlaczego, na przykład znak w niewłaściwej kolumnie lub dwie zamienione cyfry.",
          ],
        },
      ],
      steps: {
        h: "Z PDF do Excela w czterech krokach",
        items: [
          "Pobierz wyciąg jako PDF z bankowości internetowej (nie skanuj go i nie rób zdjęcia).",
          "Upuść plik PDF w SaldoProof na stronie głównej.",
          "Przeczytaj raport weryfikacji: zielony oznacza, że każde saldo zostało udowodnione.",
          "Pobierz plik Excel (XLSX) lub CSV.",
        ],
      },
      faq: [
        {
          q: "Czy mogę przekonwertować wielostronicowy wyciąg?",
          a: "Tak. Obsługiwane są wyciągi do 60 stron i 4,4 MB, a przeniesienia salda między stronami są rozpoznawane. Dowód obejmuje wszystkie wiersze. Wersja bezpłatna eksportuje pierwsze 10 wierszy, Pro eksportuje wszystkie.",
        },
        {
          q: "Czy Excel rozpozna liczby jako liczby?",
          a: "Tak. Plik XLSX zapisuje kwoty jako liczby, a daty jako daty, więc możesz od razu na nich liczyć, niezależnie od ustawień językowych Excela.",
        },
        {
          q: "Co jeśli układ mojego banku nie zostanie rozpoznany?",
          a: "Zobaczysz jasny komunikat zamiast częściowo poprawnego arkusza. Napisz przez stronę kontaktową, o który bank chodzi, a zajmiemy się obsługą tego układu.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "wyciag-bankowy-pdf-do-csv",
      name: "Wyciąg bankowy z PDF do CSV",
      title: "Wyciąg bankowy z PDF do CSV – gotowy do importu | SaldoProof",
      description:
        "Zamień wyciągi bankowe PDF na czysty plik CSV do importu w programie księgowym lub arkuszu. Każde saldo sprawdzone co do grosza, nic nie jest zapisywane.",
      eyebrow: "PDF do CSV",
      h1: "Wyciąg bankowy z PDF do CSV, gotowy do importu",
      lead: "CSV to format, którego oczekują programy księgowe, skrypty i narzędzia raportowe. SaldoProof wyodrębnia operacje z wyciągu do czystego, spójnego pliku CSV i udowadnia, że dane zgadzają się z saldami banku, zanim zaimportujesz choć jeden wiersz.",
      sections: [
        {
          h: "Plik CSV, którego nie trzeba poprawiać",
          p: [
            "Każdy wiersz to jedna operacja: data operacji, data waluty, jeśli bank ją podaje, opis, numer referencyjny, obciążenie, uznanie i saldo po operacji. Łamane opisy są łączone, nagłówki stron i przeniesienia salda usuwane, a kwoty normalizowane z formatów takich jak 1 250,50 czy -1 250,50.",
          ],
          list: [
            "Średnik jako separator i przecinek dziesiętny, jak oczekuje polski Excel",
            "Te same kolumny niezależnie od banku",
            "UTF-8, więc ą, ę, ł, ó, ś i ż przechodzą przez import bez zmian",
          ],
        },
        {
          h: "Dlaczego dane trzeba sprawdzić przed importem",
          p: [
            "Gdy operacje są już w księgach, brakujący wiersz lub odwrócony znak kosztuje dużo czasu. SaldoProof nie zatwierdzi pliku CSV, który nie zgadza się z saldem początkowym i końcowym, i wskaże dokładnie wiersz, który przerywa łańcuch.",
          ],
        },
        {
          h: "CSV czy Excel?",
          p: [
            "Wybierz CSV do importu w programie księgowym, bazie danych lub skrypcie. Wybierz XLSX, gdy ktoś będzie dalej pracował na danych albo gdy chcesz dołączyć arkusz weryfikacji jako dokumentację.",
          ],
        },
      ],
      steps: {
        h: "Z PDF do CSV",
        items: [
          "Pobierz oryginalny wyciąg jako PDF z bankowości internetowej.",
          "Upuść go w SaldoProof i poczekaj na dowód (zwykle kilka sekund).",
          "Sprawdź, czy raport pokazuje Zweryfikowano co do grosza.",
          "Pobierz plik CSV i zaimportuj go tam, gdzie potrzebujesz.",
        ],
      },
      faq: [
        {
          q: "Jakiego separatora używa plik CSV?",
          a: "Średnika i przecinka dziesiętnego, tak jak oczekuje polska wersja Excela. Niektóre programy księgowe wymagają innego układu, więc przed importem sprawdź, co przyjmuje Twój program.",
        },
        {
          q: "Czy obsługiwane są rachunki walutowe?",
          a: "Tak. Rozpoznawane są PLN, EUR, USD, GBP, CHF, NOK, SEK, DKK i inne, a waluta jest odczytywana z wyciągu lub numeru IBAN.",
        },
        {
          q: "Czy jest API?",
          a: "Silnik weryfikacji działa za prostym punktem końcowym HTTP. Jeśli chcesz automatycznie przetwarzać wiele wyciągów, napisz przez stronę kontaktową.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "biuro-rachunkowe",
      name: "Dla księgowych i biur rachunkowych",
      title: "Wyciągi bankowe do Excela dla biur rachunkowych | SaldoProof",
      description:
        "Koniec z przepisywaniem wyciągów klientów. SaldoProof zamienia PDF na Excel i CSV i udowadnia każde saldo, więc uzgodnienie jest udokumentowane.",
      eyebrow: "Dla biur rachunkowych",
      h1: "Wyciągi bankowe do Excela, stworzone dla księgowych",
      lead: "Klienci wysyłają PDF. Twój program potrzebuje operacji. SaldoProof wypełnia tę lukę odczytem, który można zweryfikować: każda liczba odczytana deterministycznie, każde saldo udowodnione, a arkusz weryfikacji możesz dołączyć do dokumentacji.",
      sections: [
        {
          h: "Typowe sytuacje",
          list: [
            "Zamknięcie roku, gdy klient ma tylko wyciągi PDF z rachunku bez połączenia z programem",
            "Zaległa księgowość nowego klienta",
            "Rachunki w bankach zagranicznych, których program nie obsługuje",
            "Due diligence i badanie sprawozdań, gdy trzeba wykazać kompletność danych",
          ],
          p: [],
        },
        {
          h: "Udokumentowane, a nie tylko przekonwertowane",
          p: [
            "Każdy eksport do Excela zawiera arkusz weryfikacji: saldo początkowe, sumę uznań, sumę obciążeń, wyliczone i podane saldo końcowe oraz różnicę (zero, gdy wszystko się zgadza). Dołącz go do akt, a uzgodnienie dokumentuje się samo.",
            "Jeśli wyciąg się nie bilansuje, SaldoProof to pokaże i wskaże wiersz. To często pierwszy sygnał brakującej strony lub edytowanego pliku PDF.",
          ],
        },
        {
          h: "Ochrona danych, którą klienci zaakceptują",
          p: [
            "Wyciągi są przetwarzane w pamięci i natychmiast usuwane. Nic nie jest zapisywane, logowane ani używane do trenowania modeli, a konto nie jest potrzebne. Łatwo to wyjaśnić klientowi i w rejestrze czynności przetwarzania zgodnym z RODO.",
          ],
        },
      ],
      steps: {
        h: "Plany dla biur",
        items: [
          "Bezpłatnie: pełna weryfikacja każdego wyciągu i eksport 10 wierszy, bez konta.",
          "Pro, 29 € miesięcznie: nielimitowana liczba wierszy, pełny eksport CSV i XLSX oraz raport rozbieżności dla każdego wiersza.",
          "Biuro, 99 € miesięcznie: wszystko z Pro dla 5 stanowisk, priorytetowe wsparcie nowych układów bankowych i faktura z VAT UE.",
        ],
      },
      faq: [
        {
          q: "Czy całe biuro może korzystać z jednej subskrypcji?",
          a: "Plan Biuro obejmuje 5 stanowisk. Klucz licencyjny aktywuje się w każdej przeglądarce, która ma z niego korzystać.",
        },
        {
          q: "Czy to zastępuje import MT940 lub połączenie z bankiem?",
          a: "Nie. Korzystaj z MT940 lub integracji bankowej, gdy są dostępne. SaldoProof jest na sytuacje, gdy masz tylko PDF, i do udowodnienia, że PDF i arkusz mówią to samo.",
        },
        {
          q: "Czy podpisujecie umowę powierzenia przetwarzania danych?",
          a: "Ponieważ żadne dane z wyciągów nie są przechowywane, przetwarzania jest bardzo mało. Napisz do nas, jeśli Twoje biuro potrzebuje umowy powierzenia.",
        },
      ],
    },
    {
      key: "check",
      slug: "sprawdz-wyciag-bankowy",
      name: "Sprawdź, czy wyciąg się zgadza",
      title: "Sprawdź, czy wyciąg bankowy jest poprawny lub edytowany | SaldoProof",
      description:
        "Sprawdź, czy wyciąg bankowy w PDF się bilansuje: SaldoProof udowadnia każde saldo i oznacza wiersz, w którym kwota została źle odczytana lub zmieniona.",
      eyebrow: "Kontrola",
      h1: "Sprawdź, czy wyciąg bankowy się bilansuje",
      lead: "Wyciąg bankowy to zamknięty system: saldo początkowe plus wszystkie operacje musi dać saldo końcowe. SaldoProof sprawdza właśnie to, wiersz po wierszu, i pokazuje dokładnie, gdzie wyciąg przestaje się zgadzać.",
      sections: [
        {
          h: "Co wychwytuje kontrola",
          list: [
            "Kwotę zmienioną bez korekty sald",
            "Zamienione cyfry, na przykład 1 520 zamiast 1 250 (różnica jest podzielna przez 9)",
            "Znak w niewłaściwej kolumnie: obciążenie wykazane jako uznanie",
            "Brakujące wiersze lub brakującą stronę między dwoma saldami",
            "Numer IBAN z nieprawidłową sumą kontrolną",
          ],
          p: [],
        },
        {
          h: "Czego nie da się udowodnić",
          p: [
            "SaldoProof sprawdza, czy wyciąg jest arytmetycznie spójny. Ktoś, kto bezbłędnie przeliczy każde saldo, może stworzyć spójne fałszerstwo. Przy decyzjach zależnych od autentyczności, na przykład wynajmie lub kredycie, poproś też o wyciąg bezpośrednio z banku.",
            "Używana w ten sposób kontrola jest szybkim pierwszym filtrem: większość edytowanych plików PDF zmieniono w jednym miejscu, a jedno miejsce wystarczy, by przerwać łańcuch.",
          ],
        },
        {
          h: "Wypróbuj na zmanipulowanym przykładzie",
          p: [
            "Na stronie głównej możesz wczytać fikcyjny wyciąg, w którym zmieniono jedną cyfrę. SaldoProof oznacza dokładnie ten wiersz, pokazuje oczekiwane saldo i różnicę oraz wyjaśnia prawdopodobną przyczynę.",
          ],
        },
      ],
      faq: [
        {
          q: "Kto z tego korzysta?",
          a: "Księgowi i biegli rewidenci, wynajmujący i pożyczkodawcy, którzy otrzymują wyciągi w PDF, oraz działy finansowe sprawdzające wyciągi przed importem.",
        },
        {
          q: "Czy kontrola jest bezpłatna?",
          a: "Tak. Pełny dowód salda jest bezpłatny dla każdego wyciągu, bez konta.",
        },
        {
          q: "Czy wyciąg jest przechowywany po kontroli?",
          a: "Nie. Jest przetwarzany w pamięci i usuwany zaraz po wysłaniu wyniku.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "import-wyciagu-do-programu-ksiegowego",
      name: "Import do programu księgowego",
      title: "Import wyciągu bankowego z PDF do programu księgowego | SaldoProof",
      description:
        "Masz tylko PDF? Zamień wyciąg na sprawdzony plik Excel lub CSV i zobacz, jakie formaty przyjmują wFirma, Comarch ERP Optima i Symfonia.",
      eyebrow: "Import do księgowości",
      h1: "Import wyciągu bankowego z PDF do programu księgowego",
      lead: "Gdy bank nie udostępnia pliku MT940 albo potrzebujesz historii sprzed podłączenia rachunku, czasem masz tylko PDF. SaldoProof zamienia go na sprawdzone pliki Excel i CSV. Zobacz, co przyjmują programy księgowe i kiedy lepiej poprosić bank o plik.",
      sections: [
        {
          h: "Jak wygląda plik z SaldoProof",
          p: [
            "SaldoProof nie łączy się z Twoim programem księgowym. Otrzymujesz plik CSV lub Excel z kolumnami Date, Value date, Description, Reference, Debit, Credit, Balance i Row verified. Plik CSV ma średniki, przecinek dziesiętny i daty DD.MM.RRRR.",
            "Jeśli import wymaga jednej kwoty ze znakiem, otwórz plik Excel, dodaj kolumnę z formułą =F2-E2 i skopiuj ją w dół. Wpływy będą dodatnie, a wypływy ujemne.",
          ],
        },
        {
          h: "Co przyjmują programy",
          p: [
            "Sprawdzono w grudniu 2026. Formaty się zmieniają, więc porównaj z pomocą danego programu.",
          ],
          list: [
            "wFirma: CSV i MT940. Uniwersalny import sam rozpoznaje układ pliku, więc możesz wypróbować plik CSV z SaldoProof.",
            "Comarch ERP Optima: MT940 oraz płaskie pliki tekstowe (txt, csv) o układzie zgodnym z wybranym formatem wymiany. Plik CSV z SaldoProof może wymagać dopasowania.",
            "Symfonia Finanse i Księgowość: pliki .txt i .mt940. Import wyciągów nie przewiduje pliku CSV.",
          ],
        },
        {
          h: "Wskazówki do czystego importu",
          p: [],
          list: [
            "Jeśli bank udostępnia MT940, użyj tego pliku",
            "Zacznij od krótkiego okresu i sprawdź, czy daty i znaki kwot są poprawne",
            "Porównaj saldo końcowe z arkuszem weryfikacji",
            "Zachowaj plik XLSX z arkuszem weryfikacji jako dokumentację",
          ],
        },
      ],
      steps: {
        h: "Z PDF do ksiąg",
        items: [
          "Przekonwertuj wyciąg w SaldoProof i sprawdź, czy jest zweryfikowany.",
          "Pobierz plik CSV lub Excel i w razie potrzeby dopasuj kolumny.",
          "Otwórz import wyciągu bankowego w programie i wybierz plik.",
          "Po imporcie sprawdź saldo końcowe.",
        ],
      },
      faq: [
        {
          q: "Czy SaldoProof ma bezpośrednią integrację z Optimą lub wFirmą?",
          a: "Nie. Pobierasz plik CSV lub XLSX i korzystasz z importu wbudowanego w program. Dzięki temu nie dajesz osobom trzecim dostępu do księgowości.",
        },
        {
          q: "Czy SaldoProof tworzy pliki MT940?",
          a: "Nie, SaldoProof eksportuje CSV i XLSX. Jeśli Twój program przyjmuje wyłącznie MT940, poproś bank o ten plik albo napisz do nas, jaki format jest Ci potrzebny.",
        },
      ],
    },
    {
      key: "bank-pko-bp",
      slug: "pko-bp-wyciag-do-excela",
      name: "PKO BP: wyciąg do Excela",
      title: "Wyciąg PKO BP z PDF do Excela i CSV – zweryfikowany | SaldoProof",
      description:
        "Zamień wyciągi z PKO Banku Polskiego (PDF) na Excel i CSV do księgowości. Każde saldo sprawdzone co do grosza, nic nie jest zapisywane.",
      eyebrow: "PKO BP",
      h1: "Wyciąg z PKO BP z PDF do Excela",
      lead: "Potrzebujesz operacji z wyciągu z PKO Banku Polskiego w Excelu lub programie księgowym, na przykład na zamknięcie roku albo dla rachunku bez integracji? SaldoProof odczytuje PDF z serwisu internetowego, odtwarza operacje i udowadnia, że salda się zgadzają.",
      sections: [
        {
          h: "Jak pobrać wyciąg w PDF",
          p: [
            "Zaloguj się do serwisu internetowego PKO BP (iPKO) lub iPKO biznes, wybierz rachunek i znajdź wyciągi, zwykle w sekcji historii lub dokumentów. Pobierz wyciąg za potrzebny okres jako PDF. Użyj oryginalnego pliku: zeskanowany lub sfotografowany wyciąg nie ma warstwy tekstowej i nie może zostać odczytany.",
          ],
        },
        {
          h: "Co SaldoProof robi z wyciągiem",
          p: [
            "Silnik znajduje kolumny daty operacji, opisu, kwoty lub obciążeń i uznań oraz salda, niezależnie od ich położenia na stronie. Kwoty w polskim formacie, jak 12 450,00, i daty jak 15.10.2026 są interpretowane poprawnie.",
            "Jeśli wyciąg ma saldo po każdej operacji, udowadniany jest każdy wiersz. Jeśli ma tylko saldo początkowe i końcowe, udowadniana jest suma: saldo początkowe + uznania − obciążenia = saldo końcowe.",
          ],
        },
        {
          h: "Zastosowania",
          list: [
            "Zamknięcie roku i uzgodnienie rachunku bankowego",
            "Uzupełnienie księgowości za zaległy okres",
            "Dokumentacja dla banku, biegłego rewidenta lub urzędu skarbowego",
            "Budżet i analiza w Excelu",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "Czy SaldoProof jest powiązany z PKO BP?",
          a: "Nie. SaldoProof to niezależne narzędzie, które odczytuje wyciąg pobrany przez Ciebie. PKO Bank Polski jest znakiem towarowym PKO Banku Polskiego S.A.",
        },
        {
          q: "Co jeśli mój wyciąg nie zostanie odczytany?",
          a: "Banki od czasu do czasu zmieniają układ. Jeśli zobaczysz komunikat, że nie znaleziono kolumn, napisz do nas przez stronę kontaktową, a nadamy temu układowi priorytet.",
        },
        {
          q: "Czy działa dla rachunków firmowych?",
          a: "Tak. Działają zarówno rachunki osobiste, jak i firmowe, o ile PDF został pobrany cyfrowo z bankowości internetowej.",
        },
      ],
    },
    {
      key: "bank-mbank",
      slug: "mbank-wyciag-do-excela",
      name: "mBank: wyciąg do Excela",
      title: "Wyciąg mBank z PDF do Excela i CSV | SaldoProof",
      description:
        "Zamień wyciągi z mBanku w PDF na Excel i CSV z dowodem salda co do grosza. Dla biur rachunkowych, firm i osób prywatnych.",
      eyebrow: "mBank",
      h1: "Wyciąg z mBanku z PDF do Excela",
      lead: "Wyciągi z mBanku są dostępne jako PDF. SaldoProof zamienia je na Excel i CSV i sprawdza, czy każda operacja i każde saldo się zgadzają, dzięki czemu możesz bezpiecznie używać danych w księgowości i uzgodnieniach.",
      sections: [
        {
          h: "Pobierz PDF z serwisu transakcyjnego",
          p: [
            "Zaloguj się do mBanku, otwórz rachunek i znajdź wyciągi, zwykle w historii lub dokumentach. Pobierz potrzebny okres jako PDF i użyj pliku bez zmian. Zeskanowany wyciąg nie ma warstwy tekstowej i nie może zostać odczytany.",
          ],
        },
        {
          h: "Sprawdzone, a nie tylko skopiowane",
          p: [
            "SaldoProof zakotwicza kolumny w wierszu nagłówka, więc obciążenie nigdy nie przesunie się do kolumny uznań. Jeśli wyciąg ma saldo po każdej operacji, każdy wiersz jest sprawdzany względem poprzedniego. Dodatkowo saldo początkowe + uznania − obciążenia musi dać saldo końcowe, co do grosza.",
            "Jeśli kontrola znajdzie rozbieżność, zobaczysz, którego wiersza dotyczy i jaka jest prawdopodobna przyczyna, na przykład dwie zamienione cyfry.",
          ],
        },
        {
          h: "Także inne polskie banki",
          p: [
            "Wiele polskich banków, w tym Pekao, Santander Bank Polska, ING Bank Śląski i Millennium, stosuje podobny układ z datą, opisem, kwotą i saldem. Jeśli mimo to zobaczysz komunikat, że nie znaleziono kolumn, napisz do nas, a sprawdzimy to.",
          ],
        },
      ],
      faq: [
        {
          q: "Czy SaldoProof jest powiązany z mBankiem?",
          a: "Nie. SaldoProof to niezależne narzędzie, które odczytuje wyciąg pobrany przez Ciebie. mBank jest znakiem towarowym mBanku S.A.",
        },
        {
          q: "Ile miesięcy mogę przekonwertować naraz?",
          a: "Jeden PDF do 60 stron i 4,4 MB naraz. Dłuższe okresy można przekonwertować jako kilka plików.",
        },
        {
          q: "Czy wyciąg jest przechowywany?",
          a: "Nie. Jest przetwarzany w pamięci i usuwany zaraz po wysłaniu wyniku.",
        },
      ],
    },
  ],
};
