import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Script from "next/script";
import Footer from "../components/ui/Footer";
import Header from "../components/ui/Header";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, robotsMetadata } from "@/lib/site";
import "./globals.css";

const WEBSITE_URL = "https://cesarecatacesare.it";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: WEBSITE_URL,
  author: {
    "@type": "Person",
    name: SITE_NAME,
  },
  image: new URL(DEFAULT_OG_IMAGE, WEBSITE_URL).toString(),
};

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Sito ufficiale`, template: `%s | ${SITE_NAME}` },
  description:
    "Il sito ufficiale di Cesare Catà: libri, lezioni-spettacolo, corsi e viaggi letterari tra filosofia, poesia e Shakespeare.",
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: SITE_NAME,
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: { icon: "/images/favicon-ce.png" },
  robots: robotsMetadata(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it">
      <head>
        {/* Iubenda richiede l'esecuzione sincrona prima degli altri script. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="https://embeds.iubenda.com/widgets/37ef730b-9d89-494e-a3bf-07d39c229898.js" />
      </head>
      <body className={`${fraunces.variable} ${dmSans.variable}`}>
        <a
          href="#contenuto"
          className="sr-only rounded-full bg-white px-5 py-3 font-sans text-base font-medium text-dark-blue shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          Vai al contenuto
        </a>
        <Header />
        <div id="contenuto" tabIndex={-1} className="pt-20 outline-none">
          {children}
        </div>
        <Footer />
        <Script src="https://cdn.iubenda.com/iubenda.js" strategy="afterInteractive" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
