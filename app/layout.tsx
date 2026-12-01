import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import CookieBanner from "../components/ui/CookieBanner";
import Footer from "../components/ui/Footer";
import Header from "../components/ui/Header";
import { IS_INDEXABLE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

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
  icons: { icon: "/images/favicon-ce.png" },
  robots: IS_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it">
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
        <CookieBanner />
      </body>
    </html>
  );
}
