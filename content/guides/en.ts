import type { LocaleGuides } from "./types";

export const en: LocaleGuides = {
  ui: {
    hub: {
      slug: "guides",
      name: "Guides",
      title: "Bank statement conversion guides | SaldoProof",
      description:
        "Guides for turning bank statement PDFs into Excel and CSV you can trust: formats, accounting imports, and how to check that a statement adds up.",
      h1: "Guides: bank statements, Excel and verified data",
      lead: "Practical guides for accountants, bookkeepers and finance teams who need bank statement data in a spreadsheet or accounting system, without retyping and without guessing.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Guides",
      cta: "Convert a statement free",
      ctaSecondary: "How verification works",
      ctaNote: "No account needed. The PDF is processed in memory and never stored.",
      faqTitle: "Frequently asked questions",
      related: "More guides",
      checkLink: "Check whether a statement adds up",
      accountantsLink: "How accountants use SaldoProof",
      proofTitle: "The SaldoProof check",
      proofBody:
        "Every running balance must follow from the row above, and the statement must reconcile: opening balance + credits − debits = closing balance, to the cent. If one figure is misread, the row is flagged.",
      bottomTitle: "Try it on your own statement",
      bottomBody:
        "Drop a PDF and see the balance proof in seconds. Verification is free; the first 10 rows export free as CSV or Excel.",
    },
    homeFaq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "How do I convert a bank statement PDF to Excel?",
          a: "Download the statement as a PDF from your online bank and drop it into SaldoProof. The engine rebuilds the ledger, proves every balance and lets you download an XLSX file with real numbers and dates, plus a Verification Proof Sheet.",
          link: { to: "excel", label: "See what the Excel file contains" },
        },
        {
          q: "Can I verify several months at once?",
          a: "Yes. Select or drop all the PDFs together, up to 24. SaldoProof proves each statement on its own, then proves the chain between them: every closing balance must equal the next opening balance to the cent, with no missing days and the same account throughout. A missing or edited statement shows up exactly where the chain breaks. The chain proof is free.",
        },
        {
          q: "Is SaldoProof free?",
          a: "Verification is free and needs no account: you get the full balance proof on every row and can export the first 10 rows as CSV or XLSX. Pro (€29 per month) unlocks unlimited rows and full exports; Firm (€99 per month) adds 5 seats for bureaus.",
        },
        {
          q: "Are my bank statements stored?",
          a: "No. PDFs are parsed in memory and discarded as soon as the response is sent. Nothing is written to disk, logged or used for model training.",
          link: { to: "privacy", label: "Read the privacy policy" },
        },
        {
          q: "Does SaldoProof use AI or OCR?",
          a: "No. Extraction is deterministic: every figure is read from the PDF's text layer by its exact position on the page. The same PDF always gives the same result, and the balance proof shows whether it is correct.",
        },
        {
          q: "Which banks and countries are supported?",
          a: "SaldoProof reads digital statements with a date, description and amount or debit/credit columns, in Norwegian, Swedish, Danish, Polish, German, French, Spanish, Dutch, Finnish and English layouts. It handles NOK, SEK, DKK, EUR, PLN, GBP and more, decimal commas and European date formats.",
          link: { to: "contact", label: "Ask about your bank’s layout" },
        },
        {
          q: "Can it read scanned statements?",
          a: "Not yet. SaldoProof reads digital PDFs downloaded from online banking, which carry a text layer. A scan or a photo has only pixels, and we would rather refuse it than guess.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "bank-statement-to-excel",
      name: "Bank statement PDF to Excel",
      title: "Convert a Bank Statement PDF to Excel — Verified | SaldoProof",
      description:
        "Convert bank statement PDFs to Excel (XLSX) with real numbers and dates, and a balance proof that every row is correct. Free to try, nothing stored.",
      eyebrow: "PDF to Excel",
      h1: "Convert a bank statement PDF to Excel, and know it is correct",
      lead: "Most PDF-to-Excel tools copy what they see and leave you to find the mistakes. SaldoProof rebuilds the ledger from your statement and proves it: every running balance is checked against the row above, and the whole statement must close to the cent.",
      sections: [
        {
          h: "Why copy-paste and generic converters go wrong",
          p: [
            "Bank statements are designed to be printed, not analysed. Columns shift between pages, descriptions wrap over two lines, and amounts are written as 1 250,50 or 1.250,50- depending on the bank. Generic PDF converters read the page in reading order, so a debit can land in the credit column, or a wrapped line becomes its own transaction.",
            "The result looks like a spreadsheet, but nobody can tell you whether it is complete. For reconciliation, audit work or a loan application, that is not good enough.",
          ],
        },
        {
          h: "What you get in the Excel file",
          p: ["The XLSX export is built for accounting work, not just for reading:"],
          list: [
            "Real numbers and real dates, so SUM, filters and pivot tables work straight away",
            "Separate debit, credit and running balance columns",
            "Descriptions joined correctly when the bank wraps them over several lines",
            "A Verification Proof Sheet with the opening balance, totals, closing balance and the result of the check",
          ],
        },
        {
          h: "How the proof works",
          p: [
            "SaldoProof reads every word on the page with its coordinates and anchors each column to the header: amounts by their right edge, text by its left. Then it checks the arithmetic. If the statement prints a running balance, each row must equal the previous balance plus or minus its amount. Finally opening balance + credits − debits must equal the closing balance.",
            "If anything does not add up, you see exactly which row breaks the chain and why, for example a sign in the wrong column or two transposed digits.",
          ],
        },
      ],
      steps: {
        h: "Convert a statement in four steps",
        items: [
          "Download the statement as a PDF from your online bank (not a scan or a photo).",
          "Drop the PDF into SaldoProof on the home page.",
          "Read the verification report: green means every balance is proven.",
          "Download the Excel (XLSX) or CSV file.",
        ],
      },
      faq: [
        {
          q: "Can I convert a multi-page statement?",
          a: "Yes. Statements up to 60 pages and 4.4 MB are supported, and balances carried from page to page are recognised. The proof covers every row; the free preview exports the first 10 rows, Pro exports all of them.",
        },
        {
          q: "Will Excel recognise the numbers?",
          a: "Yes. The XLSX file stores amounts as numbers and dates as dates, so you can calculate with them right away, whatever your Excel language settings are.",
        },
        {
          q: "What if my bank’s layout isn’t recognised?",
          a: "You will see a clear message instead of a half-correct spreadsheet. Tell us which bank it is via the contact page and we will look at supporting the layout.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "bank-statement-pdf-to-csv",
      name: "Bank statement PDF to CSV",
      title: "Bank Statement PDF to CSV — Clean, Verified Data | SaldoProof",
      description:
        "Turn bank statement PDFs into clean CSV for accounting imports, scripts and BI tools. Every balance verified to the cent. In-memory, nothing stored.",
      eyebrow: "PDF to CSV",
      h1: "Bank statement PDF to CSV, ready to import",
      lead: "CSV is what accounting systems, scripts and BI tools want. SaldoProof extracts the transactions from your statement PDF into a clean, consistent CSV file, and proves the data matches the bank’s own balances before you import a single row.",
      sections: [
        {
          h: "A CSV you don’t have to clean up",
          p: [
            "Every row is one transaction: date, value date when the bank prints one, description, reference, debit, credit and running balance. Wrapped descriptions are joined, page headers and carried-forward lines are removed, and amounts are normalised from formats like 1.250,50- or (1,250.50).",
          ],
          list: [
            "Nordic Excel format: semicolon separator and decimal comma, opens correctly in European Excel",
            "Consistent columns across banks and countries",
            "UTF-8, so å, ø, ä, ß and ł survive the import",
          ],
        },
        {
          h: "Why verification matters before an import",
          p: [
            "Once transactions are in your ledger, a missing row or a flipped sign is expensive to find. SaldoProof refuses to certify a CSV that doesn’t reconcile with the statement’s opening and closing balances, and points to the exact row that breaks the chain.",
          ],
        },
        {
          h: "When to use CSV and when to use Excel",
          p: [
            "Choose CSV for imports into accounting software, databases and scripts. Choose XLSX when a person will work with the data, or when you want the Verification Proof Sheet attached to the file for documentation.",
          ],
        },
      ],
      steps: {
        h: "From PDF to CSV",
        items: [
          "Download the original PDF statement from your online bank.",
          "Drop it into SaldoProof and wait for the proof (usually a few seconds).",
          "Check that the report says Mathematically verified.",
          "Download the CSV and import it where you need it.",
        ],
      },
      faq: [
        {
          q: "Which separator does the CSV use?",
          a: "Semicolon with a decimal comma, the format European versions of Excel expect. Some accounting systems need a different layout, so check what yours accepts before you import.",
        },
        {
          q: "Can I convert statements in different currencies?",
          a: "Yes. NOK, SEK, DKK, EUR, PLN, GBP, CHF and others are recognised, and the currency is read from the statement or the IBAN.",
        },
        {
          q: "Is there an API?",
          a: "The verification engine runs behind a simple HTTP endpoint. If you want to process statements in bulk, get in touch through the contact page.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "bank-statement-converter-for-accountants",
      name: "For accountants and bookkeepers",
      title: "Bank Statement Converter for Accountants | SaldoProof",
      description:
        "Stop retyping client bank statements. SaldoProof converts PDFs to Excel and CSV and proves every balance, so you can document the reconciliation.",
      eyebrow: "For accountants",
      h1: "A bank statement converter built for accountants",
      lead: "Clients send PDFs. Your system needs transactions. SaldoProof closes that gap with extraction you can audit: every figure read deterministically, every balance proven, and a proof sheet you can file with the working papers.",
      sections: [
        {
          h: "Typical situations",
          list: [
            "Year-end work where a client only has PDF statements for an account that isn’t connected to a bank feed",
            "Catching up on months of bookkeeping for a new client",
            "Accounts at foreign banks that your accounting system cannot connect to",
            "Due diligence and audit, where you need to show the data is complete",
          ],
          p: [],
        },
        {
          h: "Documented, not just converted",
          p: [
            "Every Excel export includes a Verification Proof Sheet: opening balance, sum of credits, sum of debits, calculated and stated closing balance, and the discrepancy (zero when verified). Attach it to the file and the reconciliation documents itself.",
            "If a statement doesn’t add up, SaldoProof says so and points to the row. That is often the first sign of a missing page or an edited PDF.",
          ],
        },
        {
          h: "Privacy your clients can accept",
          p: [
            "Statements are processed in memory and discarded immediately. Nothing is stored, logged or used to train models, and there is no account to create. It is a simple position to explain to clients and in your data processing records.",
          ],
        },
      ],
      steps: {
        h: "Plans for practices",
        items: [
          "Free: full verification of any statement and a 10-row export, no account.",
          "Pro, €29 per month: unlimited rows, full CSV and XLSX exports, row-level discrepancy reports.",
          "Firm, €99 per month: everything in Pro with 5 seats, priority support for new bank layouts and invoice billing with EU VAT.",
        ],
      },
      faq: [
        {
          q: "Can my whole team use one subscription?",
          a: "The Firm plan includes 5 seats. The licence key is activated in each browser that needs it.",
        },
        {
          q: "Does it replace bank feeds?",
          a: "No. Use bank feeds where they exist. SaldoProof is for the cases where all you have is a PDF, and for proving that a PDF and a spreadsheet say the same thing.",
        },
        {
          q: "Do you sign a data processing agreement?",
          a: "Because no statement data is stored, there is very little to process. Contact us if your practice needs a DPA.",
        },
      ],
    },
    {
      key: "check",
      slug: "check-bank-statement",
      name: "Check that a bank statement adds up",
      title: "Check a Bank Statement for Errors or Edits | SaldoProof",
      description:
        "Check whether a bank statement PDF adds up: SaldoProof proves every running balance and flags the exact row where an amount was misread or altered.",
      eyebrow: "Statement check",
      h1: "Check whether a bank statement adds up",
      lead: "A bank statement is a closed system: the opening balance plus every transaction must equal the closing balance. SaldoProof tests that, row by row, and shows you exactly where a statement stops adding up.",
      sections: [
        {
          h: "What the check catches",
          list: [
            "An amount that was changed without updating the balances",
            "Transposed digits, for example 1 520 instead of 1 250 (the difference is divisible by 9)",
            "A sign in the wrong column: a debit shown as a credit",
            "Missing rows or a missing page between two balances",
            "An IBAN with an invalid checksum",
          ],
          p: [],
        },
        {
          h: "What it cannot prove",
          p: [
            "SaldoProof checks that the statement is arithmetically consistent. A forger who recalculates every balance perfectly can produce a consistent fake. For decisions that depend on authenticity, such as a tenancy or a loan, also ask for the statement directly from the bank or through open banking.",
            "Used that way, the check is a fast first filter: most edited PDFs are edited in one place, and one place is enough to break the chain.",
          ],
        },
        {
          h: "Try it with a tampered example",
          p: [
            "On the home page you can load a fictional statement where one digit has been altered. SaldoProof flags the exact row, shows the expected balance and the difference, and explains the likely cause.",
          ],
        },
      ],
      faq: [
        {
          q: "Who uses this?",
          a: "Accountants and auditors, lenders and landlords who receive statements as PDFs, and finance teams checking statements before an import.",
        },
        {
          q: "Is the check free?",
          a: "Yes. The full balance proof is free on every statement, with no account needed.",
        },
        {
          q: "Is the statement kept after the check?",
          a: "No. It is processed in memory and discarded as soon as the result is sent.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "import-bank-statement-xero-quickbooks",
      name: "Import into Xero, QuickBooks and Sage",
      title: "Import PDF Bank Statements into Xero or QuickBooks | SaldoProof",
      description:
        "No bank feed? Turn the PDF statement into a verified spreadsheet, and see which columns Xero, QuickBooks Online and Sage Accounting need for the import.",
      eyebrow: "Accounting import",
      h1: "Import PDF bank statements into Xero, QuickBooks or Sage",
      lead: "When an account has no bank feed, or you need history from before the feed was connected, the statement PDF may be all you have. SaldoProof turns it into verified Excel and CSV files. Here is what each system expects, and what you need to adjust before the import.",
      sections: [
        {
          h: "What the SaldoProof file looks like",
          p: [
            "SaldoProof doesn’t connect to your accounting system. You get a CSV or Excel file with these columns: Date, Value date, Description, Reference, Debit, Credit, Balance and Row verified. The CSV uses semicolons, decimal commas and DD.MM.YYYY dates, which suits European Excel but not every import.",
            "Many imports want one signed amount instead of separate debit and credit columns. Open the Excel file, add a column with the formula =F2-E2 and copy it down: money in becomes positive, money out negative.",
          ],
        },
        {
          h: "What each system expects",
          p: [
            "Checked in December 2026. Import formats change, so compare with the system’s own help page.",
          ],
          list: [
            "Xero: one Amount column, negative for money out, with a decimal point rather than a comma. Adjust the file in Excel first.",
            "QuickBooks Online: three columns (Date, Description, Amount) or four (Date, Description, Credit, Debit). Three columns with a signed amount is the easier choice.",
            "Sage Accounting: Date, Description and Amount, or separate Money in and Money out columns. Amounts may contain numbers only.",
            "Sage 50: accepted formats depend on the edition and country, so check before you convert.",
          ],
        },
        {
          h: "Tips for a clean import",
          p: [],
          list: [
            "Need decimal points? Save the CSV from Excel on a computer whose region uses points, such as English (UK)",
            "Delete the columns the import doesn’t ask for, including Balance and Row verified",
            "Try one short period first, then compare the closing balance with the Proof sheet",
            "Keep the original XLSX with the Proof sheet as documentation",
          ],
        },
      ],
      steps: {
        h: "From PDF to your ledger",
        items: [
          "Convert the statement in SaldoProof and confirm it is verified.",
          "Download the Excel file and arrange the columns your system needs.",
          "Save as CSV and open the bank statement import in your accounting system.",
          "Map the columns, then check the imported closing balance.",
        ],
      },
      faq: [
        {
          q: "Does SaldoProof integrate directly with Xero or QuickBooks?",
          a: "No. You download a CSV or XLSX file and use your system’s own import. That keeps your accounting system closed to third parties.",
        },
        {
          q: "Do I have to edit the CSV first?",
          a: "For Xero and QuickBooks Online, yes: they need one signed amount or their own column order. The figures themselves are already verified, so you only change the layout.",
        },
      ],
    },
  ],
};
