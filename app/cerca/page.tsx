export const runtime = 'edge';

import Link from "next/link";
import { Suspense } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import Hero from "@/components/ui/Hero";
import { SearchResultsSkeleton } from "@/components/ui/Skeleton";
import TitleText from "@/components/ui/TitleText";
import { corsi } from "@/data/corsi";
import { libri } from "@/data/libri";
import { spettacoli } from "@/data/spettacoli";
import { viaggi } from "@/data/viaggi";
import { courseSearchEntries, searchItems } from "@/lib/search";
import { splitShowDescription } from "@/lib/show-description";
import { pageMetadata } from "@/lib/site";
import { slugify } from "@/lib/utils";

type SearchParams = Promise<{ q?: string | string[] }>;

const courseEntries = courseSearchEntries(corsi);

function BrowseLinks() {
  return (
    <div className="mt-6 flex flex-wrap gap-4">
      <Button href="/lezioni-spettacolo" variant="secondary">Lezioni-Spettacolo</Button>
      <Button href="/libri-e-scritti" variant="secondary">Libri e Scritti</Button>
      <Button href="/corsi" variant="secondary">I Corsi</Button>
      <Button href="/viaggi-letterari" variant="secondary">Viaggi Letterari</Button>
    </div>
  );
}

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";

  if (!query) {
    return (
      <div className="mt-6">
        <p className="text-pretty text-slate-700">Inserisci un termine per cercare tra spettacoli, libri, corsi e viaggi.</p>
        <BrowseLinks />
      </div>
    );
  }

  const shows = searchItems(spettacoli, query);
  const books = searchItems(libri, query);
  const courses = searchItems(courseEntries, query);
  const travels = searchItems(viaggi, query);

  if (shows.length === 0 && books.length === 0 && courses.length === 0 && travels.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-pretty text-slate-700">Nessun risultato trovato per &apos;{query}&apos;. Prova con un&apos;altra parola chiave.</p>
        <BrowseLinks />
      </div>
    );
  }

  const showResults = shows.map((show) => {
    const { subtitle, body } = splitShowDescription(show.description);
    return {
      ...show,
      subtitle,
      description: body,
      href: `/lezioni-spettacolo/${show.id}`,
    };
  });
  return (
    <div className="mt-8 space-y-10">
      {[
        { title: "Spettacoli", items: showResults },
        { title: "Libri", items: books.map((book) => ({ ...book, subtitle: "", href: `/libri-e-scritti#${book.id}` })) },
        {
          title: "Corsi",
          items: courses.map((corso) => ({
            id: corso.id,
            title: corso.title,
            subtitle: corso.subtitle,
            description: corso.excerpt,
            href: corso.href,
          })),
        },
        {
          title: "Viaggi",
          items: travels.map((viaggio) => {
            const id = slugify(viaggio.title);
            return { ...viaggio, id, subtitle: "", href: `/viaggi-letterari#${id}` };
          }),
        },
      ].filter(({ items }) => items.length > 0).map(({ title, items }) => (
        <section key={title}>
          <AnimatedText as="h2" className="font-display text-2xl font-semibold text-dark-blue">{title}</AnimatedText>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.id}>
                <article className="flex h-full flex-col rounded-2xl bg-white p-6">
                  <h3 className="font-display text-xl font-semibold text-dark-blue"><TitleText text={item.title} /></h3>
                  {item.subtitle && <p className="mt-3 font-semibold text-dark-blue">{item.subtitle}</p>}
                  <p className={`${item.subtitle ? "mt-4" : "mt-3"} line-clamp-4 text-pretty text-slate-700`}>{item.description}</p>
                  <Link href={item.href} className="-mb-3 mt-1 self-start rounded py-3 font-sans font-semibold text-primary-blue hover:text-dark-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue">
                    Leggi di più<span className="sr-only">: {item.title}</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export const metadata = pageMetadata({
  title: "Cerca",
  description: "Cerca tra libri, corsi, spettacoli e viaggi letterari di Cesare Catà.",
  path: "/cerca",
  noindex: true,
});

export default function CercaPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <Hero title="Cerca" />
      <section className="site-container min-h-[50vh] pb-20 sm:pb-28">
        <Suspense fallback={<SearchResultsSkeleton />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
