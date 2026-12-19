import type { LegalDictionary } from "@/lib/legal";

export const legalPl: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof tworzy i prowadzi {name}, niezależny programista z Polski.",
    payments: "Płatności, faktury i VAT obsługuje Polar Software, Inc. jako sprzedawca (merchant of record).",
    links: { imprint: "Informacje prawne", privacy: "Polityka prywatności", terms: "Regulamin", cookies: "Pliki cookie" },
  },
  updated: "Ostatnia aktualizacja: {date}",
  addressLabel: "Adres",
  docs: {
    imprint: {
      title: "Informacje prawne",
      description: "Kto prowadzi SaldoProof i jak się z nami skontaktować.",
      sections: [
        {
          h: "Usługodawca",
          p: [
            "SaldoProof (saldoproof.com) tworzy i prowadzi {name} — osoba fizyczna, niezależny programista działający w Polsce.",
            "E-mail: {email}",
          ],
        },
        {
          h: "Sprzedaż i faktury",
          p: [
            "Płatne plany sprzedaje Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA), który działa jako sprzedawca (merchant of record). Polar obsługuje płatności, wystawia faktury i rozlicza VAT. Do zakupu stosuje się warunki zakupu Polar.",
          ],
        },
        {
          h: "Zastrzeżenie",
          p: [
            "SaldoProof sprawdza, czy kwoty na wyciągu bankowym są ze sobą matematycznie spójne. Nie jest to usługa audytorska, księgowa ani prawna, a wynik nie zastępuje Twojej własnej, profesjonalnej weryfikacji.",
          ],
        },
      ],
    },
    privacy: {
      title: "Polityka prywatności",
      description: "Jak SaldoProof przetwarza Twoje dane — w skrócie: Twoje wyciągi nigdy nie są przechowywane.",
      sections: [
        { h: "Administrator danych", p: ["Administratorem danych w rozumieniu RODO jest {name}, Polska. Pytania i wnioski: {email}."] },
        {
          h: "Przesyłane wyciągi bankowe",
          p: [
            "Przesłane pliki PDF są przetwarzane wyłącznie w pamięci RAM serwera w celu przygotowania wyniku weryfikacji, który trafia bezpośrednio do Twojej przeglądarki. Plik i odczytane dane są usuwane natychmiast po wysłaniu odpowiedzi. Nigdy nie są zapisywane na dysku ani w bazie danych, nie trafiają do logów i nie służą do trenowania modeli.",
            "Podstawa prawna: wykonanie usługi, o którą prosisz (art. 6 ust. 1 lit. b RODO).",
          ],
        },
        {
          h: "Klucze licencyjne",
          p: [
            "Po aktywacji licencji klucz jest zapisywany w pamięci lokalnej (localStorage) Twojej przeglądarki, aby funkcje Pro pozostały odblokowane. W celu weryfikacji klucz jest przesyłany do usługi licencyjnej Polar. W każdej chwili możesz go usunąć w oknie eksportu.",
          ],
        },
        {
          h: "Płatności",
          p: [
            "Płatność odbywa się na stronach Polar. Polar Software, Inc. przetwarza Twoje dane płatnicze i rozliczeniowe jako odrębny administrator, zgodnie z własną polityką prywatności. Otrzymujemy wyłącznie informacje potrzebne do obsługi subskrypcji.",
          ],
        },
        {
          h: "Formularz kontaktowy",
          p: [
            "Wiadomości z formularza kontaktowego są dostarczane do naszej skrzynki przez usługę formularzy Web3Forms (web3forms.com). Imię, adres e-mail i treść wiadomości wykorzystujemy wyłącznie, aby Ci odpowiedzieć, na podstawie naszego prawnie uzasadnionego interesu w udzielaniu odpowiedzi na zapytania, i usuwamy je po zakończeniu sprawy.",
          ],
        },
        {
          h: "Hosting i logi serwera",
          p: [
            "Serwis działa na infrastrukturze Vercel Inc. Podczas wizyty krótko przetwarzane są dane techniczne, takie jak adres IP, czas i adres żądanej strony, aby udostępnić serwis i chronić go przed nadużyciami (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO). Treść żądań — w tym przesyłane pliki — nie jest logowana. Przekazywanie danych do USA odbywa się na podstawie standardowych klauzul umownych UE.",
            "Czcionki są serwowane z naszej własnej domeny. Nie używamy narzędzi reklamowych.",
          ],
        },
        {
          h: "Statystyki (MMPboard)",
          p: [
            "Korzystamy z MMPboard (mmpboard.com), aby liczyć wyświetlenia stron, kliknięcia najważniejszych przycisków i kilka zdarzeń, takich jak zakończona weryfikacja lub aktywowana licencja. Zdarzenia nigdy nie zawierają treści wyciągów, kwot, numerów rachunków ani kluczy licencyjnych. Statystyki pomagają nam ulepszać usługę (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO).",
          ],
        },
        {
          h: "Twoje prawa",
          p: [
            "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu. Napisz na {email}. Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (UODO).",
          ],
        },
      ],
    },
    terms: {
      title: "Regulamin",
      description: "Zasady korzystania z SaldoProof.",
      sections: [
        {
          h: "Usługa",
          p: [
            "SaldoProof zamienia cyfrowe wyciągi bankowe w PDF na pliki CSV i XLSX oraz sprawdza matematyczną spójność sald. Plan bezpłatny obejmuje pełny dowód salda i eksport pierwszych 10 wierszy. Plany płatne odblokowują pełny eksport.",
          ],
        },
        {
          h: "Twoja odpowiedzialność",
          p: [
            "Przesyłaj wyłącznie wyciągi, do których przetwarzania masz prawo. Zawsze sprawdź wynik przed wykorzystaniem go w księgowości. Status „zweryfikowano” oznacza, że odczytane kwoty się bilansują — nie potwierdza, że sam wyciąg jest autentyczny lub kompletny.",
          ],
        },
        {
          h: "Subskrypcje",
          p: [
            "Plany Pro (29 € miesięcznie) i Biuro (99 € miesięcznie), ceny netto, sprzedaje i fakturuje Polar Software, Inc. jako sprzedawca. Subskrypcje odnawiają się co miesiąc i można je anulować w dowolnym momencie ze skutkiem na koniec bieżącego okresu. Ustawowe prawa konsumenta pozostają nienaruszone.",
          ],
        },
        { h: "Klucze licencyjne", p: ["Klucze licencyjne są przypisane do kupującego lub do stanowisk w planie Biuro i nie mogą być publicznie udostępniane ani odsprzedawane."] },
        {
          h: "Dostępność i odpowiedzialność",
          p: [
            "Dokładamy wszelkich starań, aby SaldoProof działał poprawnie i był dostępny, jednak usługa jest świadczona w stanie „takim, jaki jest”. W granicach dozwolonych przez prawo odpowiedzialność ogranicza się do winy umyślnej i rażącego niedbalstwa. Bezwzględnie obowiązujące przepisy, w tym wobec konsumentów, pozostają nienaruszone.",
          ],
        },
        { h: "Prawo właściwe", p: ["Regulamin podlega prawu polskiemu. Bezwzględnie obowiązujące przepisy ochrony konsumentów w kraju Twojego zamieszkania nadal mają zastosowanie."] },
      ],
    },
    cookies: {
      title: "Pliki cookie",
      description: "SaldoProof nie używa reklamowych plików cookie.",
      sections: [
        {
          h: "Z czego korzystamy",
          p: [
            "SaldoProof nie zapisuje plików cookie do celów reklamowych. Do statystyk odwiedzin używamy MMPboard, które wczytuje niewielki skrypt z mmpboard.com i rejestruje wyświetlenia stron oraz kliknięcia. Szczegóły znajdziesz w polityce prywatności.",
            "Jeśli aktywujesz licencję, klucz jest przechowywany w pamięci lokalnej przeglądarki. Jest on niezbędny do działania funkcji, o którą prosisz, i opuszcza Twoje urządzenie wyłącznie w celu weryfikacji.",
          ],
        },
        { h: "Podmioty zewnętrzne", p: ["Po przejściu do płatności trafiasz na strony Polar, który może zapisać pliki cookie potrzebne do bezpiecznej płatności, zgodnie z własną polityką."] },
      ],
    },
  },
};
