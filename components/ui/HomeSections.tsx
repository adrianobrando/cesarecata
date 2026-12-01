"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { libri } from "@/data/libri";
import AnimatedText from "./AnimatedText";
import Button from "./Button";
import HomeVideos from "./HomeVideos";

const programs = [
  {
    title: "I Corsi",
    image: "/images/pic-bg-corsi.png",
    href: "/corsi",
    description:
      "Percorsi formativi per scoprire l’arte di parlare in pubblico, raccontare storie e pensare. Per adulti e ragazzi.",
  },
  {
    title: "Viaggi Letterari",
    image: "/images/pic-bg-viaggiletterari.png",
    href: "/viaggi-letterari",
    description:
      "Dall’Irlanda di Yeats alla Grecia di Omero, viaggi sulle tracce dei grandi scrittori e dei loro mondi.",
  },
];

export default function HomeSections() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section
        id="bio"
        aria-labelledby="home-bio-title"
        className="site-container grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20"
      >
        <div className="lg:order-2">
          <AnimatedText as="h2" id="home-bio-title" className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
            Bio
          </AnimatedText>
          <p className="mt-4 leading-relaxed text-slate-700">
            Cesare Catà (Porto San Giorgio, 1981) è un filosofo e uno storyteller teatrale. Come
            una specie di trobadore del nuovo millennio, si esibisce in lezioni-spettacolo in cui
            racconta Shakespeare, gli antichi miti, le fiabe folkloriche, i grandi classici della
            letteratura. Porta le sue storie sia in teatro che in luoghi inusuali come spiagge,
            pub, boschi, montagne. Nei suoi racconti si intrecciano il teatro di narrazione, la
            psicologia archetipica e la stand-up comedy.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Dottore di Ricerca (PhD) in Filosofia del Rinascimento presso l’Università di Macerata,
            ha avuto esperienze di formazione e collaborazione con università e centri di ricerca
            in USA, Francia, Germania, Irlanda. Vive nelle Marche, nella terra che tanto ama tra
            l’Adriatico e i Monti Sibillini.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Tra le sue pubblicazioni: <em>Chiedilo a Shakespeare</em> (Ponte alle Grazie);{" "}
            <em>Una zattera per Itaca. L’Odissea come guida spirituale</em> (Ponte alle Grazie);{" "}
            <em>Tra i pub e le Fate. Viaggio magico e letterario in Irlanda</em> (Il Melangolo);{" "}
            <em>Addio, Cavaliere! Filosofia e destino del corteggiamento</em> (Liberilibri);{" "}
            <em>Contro il morire della luce. Dylan Thomas</em> (Ares).
          </p>
          <Button href="/biografia" variant="secondary" className="mt-6">
            Scopri la biografia
          </Button>
        </div>
        <Image
          src="/images/pic-cesare_1.jpg"
          alt="Cesare Catà legge accanto a un leggio"
          width={768}
          height={960}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full lg:order-1"
        />
      </section>

      <section aria-labelledby="home-shows-title" className="site-container py-4 sm:py-6">
        <div className="relative min-h-[32rem] overflow-hidden rounded-2xl bg-dark-blue sm:min-h-[36rem]">
          <Image
            src="/images/pic-shakespeareonthebeach_1.jpg"
            alt=""
            fill
            sizes="(min-width: 1536px) 1536px, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-blue via-dark-blue/85 to-transparent" />
          <div className="relative mx-auto flex min-h-[32rem] max-w-4xl flex-col items-start justify-end px-6 pb-12 pt-16 text-left text-white sm:min-h-[36rem] sm:items-center sm:text-center">
            <AnimatedText as="h2" id="home-shows-title" className="font-display text-4xl font-normal sm:text-5xl">
              Lezioni-Spettacolo
            </AnimatedText>
            <p className="mt-4 text-lg leading-relaxed sm:text-xl">
              Come un trobadore contemporaneo, Cesare Catà intreccia filosofia, letture teatrali,
              psicologia archetipica e stand-up comedy per raccontare antiche storie sempre nuove,
              tra incanto e ironia.
            </p>
            <div className="mt-8 flex flex-wrap justify-start gap-4 sm:justify-center">
              <Button href="/lezioni-spettacolo" variant="inverse">Repertorio spettacoli</Button>
              <Button href="/calendario" variant="inverse">
                Scopri il calendario
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Corsi e viaggi letterari"
        className="site-container grid gap-8 pb-4 pt-8 sm:pb-6 sm:pt-10 lg:grid-cols-2"
      >
        {programs.map(({ title, image, href, description }) => (
          <article
            key={title}
            className="relative flex min-h-[26rem] items-end overflow-hidden rounded-2xl bg-dark-blue sm:min-h-[30rem]"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-dark-blue via-dark-blue/85 to-transparent"
            />
            <div className="relative p-6 text-white sm:p-8">
              <AnimatedText as="h2" className="font-display text-3xl font-normal sm:text-4xl">
                {title}
              </AnimatedText>
              <p className="mt-3 leading-relaxed">{description}</p>
              <Button
                href={href}
                variant="inverse"
                className="mt-6"
              >
                Scopri di più<span className="sr-only">: {title}</span>
              </Button>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="home-books-title" className="site-container pb-20 pt-4 sm:pb-28 sm:pt-6">
        <div className="grid items-center gap-4 rounded-2xl bg-light-blue px-6 py-6 sm:px-8 sm:py-10 md:grid-cols-2 md:gap-8">
          <div className="order-last md:order-2">
            <AnimatedText as="h2" id="home-books-title" className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
              Libri e Scritti
            </AnimatedText>
            <p className="mt-4 text-lg leading-relaxed text-slate-700 sm:text-xl">
              Tra filosofia, letteratura e miti, libri e scritti diventano un invito a esplorare
              storie, idee e mondi incantati.
            </p>
            <Button href="/libri-e-scritti" variant="primary" className="mt-8">
              Scopri libri e scritti
            </Button>
          </div>
          <div className="order-first min-w-0 px-4 sm:px-8 md:order-1">
            <div className="relative flex h-[220px] items-center [perspective:1000px] sm:h-[280px] md:h-[340px]">
              {libri.slice(0, 5).map((libro, index) => (
                <motion.div
                  key={libro.id}
                  className="absolute aspect-[2/3] w-[34%] max-w-[190px] rounded-xl shadow-2xl motion-reduce:!opacity-100 motion-reduce:![transform:rotateY(-15deg)]"
                  style={{ left: `${3 + index * 15}%`, zIndex: 5 - index }}
                  initial={reduceMotion ? false : { opacity: 0, x: -50, rotateY: -30 }}
                  animate={reduceMotion ? { opacity: 1, x: 0, rotateY: -15 } : undefined}
                  whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotateY: -15 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                >
                  <Image
                    src={libro.image}
                    alt={libro.title}
                    fill
                    sizes="(min-width: 1280px) 190px, (min-width: 768px) 17vw, 34vw"
                    className="rounded-xl object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <HomeVideos />
    </>
  );
}
