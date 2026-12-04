"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AnimatedText from "./AnimatedText";
import Button from "./Button";

declare global {
  interface Window {
    _iub?: { cs?: { api?: { openPreferences?: () => void } } };
  }
}

const videos = [
  {
    id: "5RdFVV-kARk",
    title: "Le parole che cambiano il mondo | Cesare Catà | TEDxTrentoSalon",
  },
  {
    id: "gUwgy8R1JCA",
    title: "Nausicaa e gli amori non sincronizzati. Cesare Catà racconta l'Odissea",
  },
  {
    id: "DApSOqswtj0",
    title: "L'Urlo della Farfalla: Jim Morrison e il mito di Dioniso",
  },
  {
    id: "0gcML5g5YJ8",
    title: "Cesare Catà racconta l'Odissea. Un viaggio nel poema attraverso i locali marchigiani",
  },
  {
    id: "-EAjm1nLxDg",
    title: "La forza magica delle storie. | Cesare Catà | TEDxFermo",
  },
  {
    id: "yAXzcXObSws",
    title: "Shakespeare On The Beach 2023 - Lezione-spettacolo su Il Mercante di Venezia di Cesare Catà",
  },
  {
    id: "TEB-vbgeIvw",
    title: "L’Odissea: il viaggio che insegna a diventare sé stessi | Cesare Catà",
  },
  {
    id: "Ofm_-PgmloI",
    title: "Il tradimento di Cesare secondo Shakespeare | Cesare Catà",
  },
  {
    id: "llYnHf6WX-Q",
    title: "Cesare Catà - Addio Cavaliere! Filosofia e destino del corteggiamento",
  },
  {
    id: "ucLqVHhBSYw",
    title: "Popsophia 2020 - “Via col Vento” con Cesare Catà",
  },
  {
    id: "4j_9nE5-kzU",
    title: "Shakespeare On the Beach: lezione-spettacolo sull'Otello. A cura di Cesare Catà",
  },
  {
    id: "OcTEoVwhU2g",
    title: "Marche telling | I Mazzamurelli, folletti marchigiani",
  },
  {
    id: "y-SiYjT9rZk",
    title: "Storia e segreti de la scuola di Atene di Raffaello Sanzio",
  },
];

export default function HomeVideos() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playerBlocked, setPlayerBlocked] = useState(false);
  const [preferencesUnavailable, setPreferencesUnavailable] = useState(false);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastPlayingId = useRef<string | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (playingId) {
      lastPlayingId.current = playingId;
      const container = playerContainerRef.current;
      if (!container) return;

      const updateBlocked = () => {
        const player = container.querySelector("iframe");
        setPlayerBlocked(
          !!player && player.getAttribute("src") === "about:blank" &&
          (player.hasAttribute("data-cmp-src") || player.hasAttribute("data-suppressedsrc"))
        );
      };
      const observer = new MutationObserver(updateBlocked);
      observer.observe(container, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src", "data-cmp-src", "data-suppressedsrc"],
      });
      updateBlocked();
      closeRef.current?.focus();
      return () => observer.disconnect();
    } else if (lastPlayingId.current) {
      triggerRefs.current[lastPlayingId.current]?.focus();
      lastPlayingId.current = null;
    }
  }, [playingId]);

  function scrollVideos(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const firstVideo = carousel?.firstElementChild;
    if (!carousel || !(firstVideo instanceof HTMLElement)) return;

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (firstVideo.offsetWidth + gap),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function openPrivacyPreferences() {
    const api = window._iub?.cs?.api;
    if (api?.openPreferences) {
      api.openPreferences();
    } else {
      setPreferencesUnavailable(true);
    }
  }

  return (
    <section aria-labelledby="home-videos-title" className="site-container pb-20 sm:pb-28">
      <div className="mb-8 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <AnimatedText as="h2" id="home-videos-title" className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
            Storie da ascoltare
          </AnimatedText>
          <p className="mt-4 text-lg leading-relaxed text-slate-700 sm:text-xl">
            Filosofia, letteratura e racconti prendono vita: guarda i video di Cesare Catà.
          </p>
        </div>
        <Button
          href="https://www.youtube.com/@magicalafternoon8519"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="shrink-0 gap-2"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M21.58 7.19a2.76 2.76 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.76 2.76 0 0 0-1.94 1.95A28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.76 2.76 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.76 2.76 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.5v-7l6 3.5-6 3.5Z" />
          </svg>
          Vai al canale YouTube
        </Button>
      </div>

      <motion.div
        ref={carouselRef}
        role="region"
        aria-label="Video: scorri orizzontalmente"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        {videos.map((video) => (
          <article
            key={video.id}
            className="relative aspect-video min-h-[200px] w-[calc(100%-2rem)] min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl bg-dark-blue lg:w-[calc((100%_-_3rem)/3)]"
          >
            {playingId === video.id ? (
              <>
                <div
                  ref={playerContainerRef}
                  inert={playerBlocked || undefined}
                  className={`absolute inset-0 ${playerBlocked ? "pointer-events-none opacity-0" : ""}`}
                >
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&controls=1&playsinline=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                {playerBlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 py-12 text-center text-sm text-white sm:text-base">
                    <p>Il video è bloccato dalle tue preferenze sulla privacy.</p>
                    <button
                      type="button"
                      onClick={openPrivacyPreferences}
                      className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Modifica le preferenze privacy
                    </button>
                    {preferencesUnavailable && (
                      <p role="alert">Preferenze privacy non disponibili. Puoi guardare il video su YouTube.</p>
                    )}
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Guarda il video su YouTube
                    </a>
                  </div>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  aria-label={`Chiudi video: ${video.title}`}
                  onClick={() => setPlayingId(null)}
                  className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-dark-blue text-2xl text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </>
            ) : (
              <button
                ref={(node) => { triggerRefs.current[video.id] = node; }}
                type="button"
                aria-label={`Riproduci: ${video.title}`}
                onClick={() => {
                  setPlayerBlocked(false);
                  setPreferencesUnavailable(false);
                  setPlayingId(video.id);
                }}
                className="absolute inset-0 w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <Image
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="rounded-none object-cover"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-dark-blue/20" />
                <span aria-hidden="true" className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-dark-blue shadow-lg">
                  <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}
            <h3 className={playingId === video.id
              ? "sr-only"
              : "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent px-4 pb-4 pt-10 font-display text-base font-normal leading-snug text-white sm:text-lg"
            }>
              {video.title}
            </h3>
          </article>
        ))}
      </motion.div>
      <nav aria-label="Navigazione video" className="mt-4 flex items-center justify-end gap-3">
        <button
          type="button"
          aria-label="Video precedente"
          onClick={() => scrollVideos(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-blue bg-white text-2xl text-primary-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          aria-label="Video successivo"
          onClick={() => scrollVideos(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-blue bg-white text-2xl text-primary-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          <span aria-hidden="true">→</span>
        </button>
      </nav>
    </section>
  );
}
