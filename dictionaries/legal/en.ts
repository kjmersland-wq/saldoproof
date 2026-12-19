import type { LegalDictionary } from "@/lib/legal";

export const legalEn: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof is developed and operated by {name}, an independent software developer in Poland.",
    payments: "Payments, invoices and VAT are handled by Polar Software, Inc. as merchant of record.",
    links: { imprint: "Legal notice", privacy: "Privacy policy", terms: "Terms of service", cookies: "Cookies" },
  },
  updated: "Last updated: {date}",
  addressLabel: "Address",
  docs: {
    imprint: {
      title: "Legal notice",
      description: "Who operates SaldoProof and how to reach us.",
      sections: [
        {
          h: "Service provider",
          p: [
            "SaldoProof (saldoproof.com) is developed and operated by {name}, a private individual working as an independent software developer in Poland.",
            "Email: {email}",
          ],
        },
        {
          h: "Sales and invoicing",
          p: [
            "Paid plans are sold by Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, USA), which acts as merchant of record. Polar processes payments, issues invoices and handles VAT. Polar’s buyer terms apply to your purchase.",
          ],
        },
        {
          h: "Disclaimer",
          p: [
            "SaldoProof checks whether the figures in a bank statement are arithmetically consistent. It is not an audit, accounting or legal service, and the result does not replace your own professional review.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "How SaldoProof handles your data — in short: your statements are never stored.",
      sections: [
        {
          h: "Controller",
          p: ["The controller under the GDPR is {name}, Poland. Questions and requests: {email}."],
        },
        {
          h: "Bank statements you upload",
          p: [
            "Uploaded PDFs are processed only in server memory to produce the verification result, which is returned straight to your browser. The file and the extracted data are discarded as soon as the response is sent. They are never written to disk, stored in a database, logged, or used to train any model.",
            "Legal basis: performance of the service you request (Art. 6(1)(b) GDPR).",
          ],
        },
        {
          h: "Licence keys",
          p: [
            "If you activate a licence, the key is saved in your browser’s local storage so you stay unlocked. To check it, the key is sent to Polar’s licence validation service. You can remove it at any time in the export dialog.",
          ],
        },
        {
          h: "Payments",
          p: [
            "Checkout takes place on Polar’s pages. Polar Software, Inc. processes your payment and billing details as an independent controller under its own privacy policy. We receive only what is needed to manage your subscription.",
          ],
        },
        {
          h: "Contact form",
          p: [
            "Messages sent through the contact form are delivered to our mailbox by the form service Web3Forms (web3forms.com). We use your name, email address and message only to reply to you, on the basis of our legitimate interest in answering enquiries, and delete them once the matter is closed.",
          ],
        },
        {
          h: "Hosting and server logs",
          p: [
            "The website runs on Vercel Inc. When you visit, technical data such as IP address, time and requested URL is processed briefly to deliver the site and protect it from abuse (legitimate interest, Art. 6(1)(f) GDPR). Request contents — including uploaded files — are not logged. Transfers to the USA rely on the EU Standard Contractual Clauses.",
            "Fonts are served from our own domain. We use no advertising tools.",
          ],
        },
        {
          h: "Statistics (MMPboard)",
          p: [
            "We use MMPboard (mmpboard.com) to count page views, clicks on key buttons and a few events, such as a completed verification or an activated licence. These events never contain statement contents, amounts, account numbers or licence keys. The statistics help us improve the service (legitimate interest, Art. 6(1)(f) GDPR).",
          ],
        },
        {
          h: "Your rights",
          p: [
            "You have the right of access, rectification, erasure, restriction, data portability and objection. Write to {email}. You may also lodge a complaint with a supervisory authority — in Poland, the President of the Personal Data Protection Office (UODO).",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of service",
      description: "The rules for using SaldoProof.",
      sections: [
        {
          h: "The service",
          p: [
            "SaldoProof converts digital bank statement PDFs into CSV and XLSX and checks that the balances are arithmetically consistent. The free plan includes the full balance proof and an export of the first 10 rows. Paid plans unlock complete exports.",
          ],
        },
        {
          h: "Your responsibility",
          p: [
            "Only upload statements you are entitled to process. Always review the output before using it in your accounting. A “verified” result means the extracted figures add up; it does not confirm that the bank statement itself is genuine or complete.",
          ],
        },
        {
          h: "Subscriptions",
          p: [
            "Pro (€29 per month) and Firm (€99 per month), excluding VAT, are sold and billed by Polar Software, Inc. as merchant of record. Subscriptions renew monthly and can be cancelled at any time with effect from the end of the current period. Statutory consumer rights are not affected.",
          ],
        },
        {
          h: "Licence keys",
          p: ["Licence keys are personal to the buyer, or to the seats of a Firm plan, and may not be shared publicly or resold."],
        },
        {
          h: "Availability and liability",
          p: [
            "We work hard to keep SaldoProof accurate and available, but it is provided “as is”. To the extent permitted by law, liability is limited to intent and gross negligence; mandatory liability, including towards consumers, remains unaffected.",
          ],
        },
        {
          h: "Applicable law",
          p: ["These terms are governed by Polish law. Mandatory consumer protection rules of your country of residence continue to apply."],
        },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof uses no advertising cookies.",
      sections: [
        {
          h: "What we use",
          p: [
            "SaldoProof sets no advertising cookies. For visitor statistics we use MMPboard, which loads a small script from mmpboard.com and records page views and clicks; see the privacy policy for details.",
            "If you activate a licence, the key is kept in your browser’s local storage. It is strictly necessary for the feature you asked for and never leaves your device except to be validated.",
          ],
        },
        {
          h: "Third parties",
          p: ["When you open checkout, you are taken to Polar, which may set the cookies it needs for secure payment under its own policy."],
        },
      ],
    },
  },
};
