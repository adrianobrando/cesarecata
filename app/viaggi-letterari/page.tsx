import Image from "next/image";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import Hero from "@/components/ui/Hero";
import { viaggi } from "@/data/viaggi";
import { pageMetadata } from "@/lib/site";
import { slugify } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Viaggi letterari",
  description:
    "Scopri i viaggi letterari di Cesare Catà: itinerari nei luoghi di poeti e scrittori, tra paesaggi, storie e letteratura.",
  path: "/viaggi-letterari",
});

export default function ViaggiLetterariPage() {
  return (
    <main>
      <Hero
        title="Viaggi Letterari"
        subtitle="In cammino nei luoghi delle storie."
      />
      <section className="site-container pb-20 sm:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/images/pic-bg-viaggiletterari.png"
            alt="Cesare Catà accompagna un gruppo di viaggiatori in un bosco"
            width={1200}
            height={800}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="aspect-[3/2] w-full object-cover"
          />
          <div>
            <AnimatedText as="h2" className="font-display text-3xl text-dark-blue sm:text-4xl">
              La letteratura, chiave di un luogo
            </AnimatedText>
            <p className="mt-5 leading-relaxed text-slate-700">
              La letteratura è una chiave per conoscere lo spirito più autentico di un luogo,
              l’essenziale genius loci di una terra. I racconti di Cesare Catà partono dalle
              parole e dalle vite dei grandi scrittori per accompagnare i viaggiatori non solo
              nella visita geografica di un paese, ma nell’anima di un popolo: le sue tradizioni,
              i suoi miti, la sua identità. Un percorso unico ed emozionante.
            </p>
            <Button href="/contatti" className="mt-6">
              Richiedi informazioni
            </Button>
          </div>
        </div>

        <section aria-labelledby="itinerari-title" className="mt-16 sm:mt-20">
          <AnimatedText
            as="h2"
            id="itinerari-title"
            className="font-display text-3xl text-dark-blue sm:text-4xl"
          >
            I percorsi proposti
          </AnimatedText>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {viaggi.map((viaggio) => (
              <li key={viaggio.title} id={slugify(viaggio.title)} className="scroll-mt-24">
                <article className="h-full overflow-hidden rounded-2xl bg-white shadow-sm">
                  <Image
                    src={viaggio.image}
                    alt={viaggio.imageAlt}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-[8/5] w-full rounded-none object-cover"
                  />
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl text-dark-blue">
                      {viaggio.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-700">
                      {viaggio.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
