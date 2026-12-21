import type { Metadata, Viewport } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";

const SITE_URL = "https://pep.patrickattankurugu.com";
const TITLE = "AfricaPEP | Open-source PEP screening for Africa";
const DESCRIPTION =
  "Screen a name against 48,000+ politically exposed persons across 54 African countries, drawn from Wikidata. Open source, with the name matcher's precision and recall published.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | AfricaPEP" },
  description: DESCRIPTION,
  authors: [{ name: "Patrick Attankurugu", url: "https://patrickattankurugu.com" }],
  keywords: ["PEP", "KYC", "AML", "Africa", "compliance", "screening", "politically exposed persons"],
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: "AfricaPEP", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#059669" };

const footerLink = "text-emerald-700 hover:underline";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-emerald-700 focus:px-3 focus:py-1.5 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <NavBar />
        <main id="main">{children}</main>
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-500 space-y-2">
            <p>
              Open-source PEP data for the 54 African countries, drawn from Wikidata and refreshed weekly. A screening
              aid for analysts, not a clearance: a name with no match here can still be a politically exposed person.
            </p>
            <p className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              <a href="https://patrickattankurugu.com" className={footerLink}>Built by Patrick Attankurugu</a>
              <a href="https://patrickattankurugu.com/projects/africapep" className={footerLink}>Case study and evaluation</a>
              <a href="https://github.com/PatrickAttankurugu/AfricaPEP" className={footerLink}>Source (MIT)</a>
              <a href="https://github.com/PatrickAttankurugu/AfricaPEP/blob/main/docs/API.md" className={footerLink}>API guide</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
