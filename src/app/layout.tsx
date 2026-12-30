import type { Metadata, Viewport } from "next";
import { Anek_Telugu, Bricolage_Grotesque, Figtree } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DESCRIPTION, PARENT_NAME, PARENT_URL, SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = Figtree({ variable: "--font-body", subsets: ["latin"] });
const telugu = Anek_Telugu({ variable: "--font-telugu", subsets: ["telugu"], weight: ["700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: local creators for local businesses`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  publisher: PARENT_NAME,
  openGraph: { type: "website", locale: "en_IN", siteName: SITE_NAME, title: `${SITE_NAME}. ${TAGLINE}`, description: DESCRIPTION },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffc42e" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  slogan: TAGLINE,
  description: DESCRIPTION,
  areaServed: ["Andhra Pradesh", "Telangana"],
  parentOrganization: { "@type": "Organization", name: PARENT_NAME, url: PARENT_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${telugu.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
