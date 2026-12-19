import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saldoproof.com"),
  title: "SaldoProof — Bank statement PDFs, mathematically verified",
  description:
    "Convert European bank statement PDFs to CSV and Excel with a deterministic balance proof: Opening + Transactions = Closing, to the cent. Zero-retention, in-memory processing.",
  openGraph: {
    title: "SaldoProof — Bank statement PDFs, mathematically verified",
    description: "Deterministic, coordinate-based extraction with a row-by-row balance proof. NOK, SEK, EUR, PLN.",
    url: "https://saldoproof.com",
    siteName: "SaldoProof",
    type: "website",
  },
  applicationName: "SaldoProof",
  appleWebApp: {
    capable: true,
    title: "SaldoProof",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
