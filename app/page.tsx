export const runtime = "edge";

import { Suspense } from "react";
import Hero from "@/components/ui/Hero";
import HomeSections from "@/components/ui/HomeSections";
import HomeUpcomingEvents from "@/components/ui/HomeUpcomingEvents";
import { pageMetadata, SITE_NAME } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: `${SITE_NAME} | Sito ufficiale`,
    description:
      "Il sito ufficiale di Cesare Catà: scopri libri, lezioni-spettacolo, corsi e viaggi letterari tra filosofia, poesia e Shakespeare.",
    path: "/",
  }),
  title: { absolute: `${SITE_NAME} | Sito ufficiale` },
};

export default function Home() {
  return (
    <main>
      <Hero
        title="A thing of beauty is a joy forever"
        subtitle="La magia delle parole delle antiche storie risuona in nuovi racconti incantati"
        breadcrumbs={[]}
        home
        videoUrl="/videos/hero-video_cesare.mp4"
        cta={{ label: "Scopri i prossimi eventi", href: "/calendario" }}
      />
      <Suspense fallback={null}>
        <HomeUpcomingEvents />
      </Suspense>
      <HomeSections />
    </main>
  );
}
