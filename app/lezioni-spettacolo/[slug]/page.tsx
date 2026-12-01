export const runtime = 'edge';

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import { EventDateLocation, EventEntry } from "@/components/ui/EventDetails";
import Hero from "@/components/ui/Hero";
import { ShowDatesSkeleton } from "@/components/ui/Skeleton";
import { spettacoli, type Spettacolo } from "@/data/spettacoli";
import { monthKey } from "@/lib/calendar-months";
import { splitShowDescription } from "@/lib/show-description";
import { getSupabase } from "@/lib/supabase";
import { pageMetadata } from "@/lib/site";
import type { Event } from "@/types/database";

type ShowEvent = Pick<Event, "id" | "event_date" | "location" | "entry_type" | "ticket_link">;


async function UpcomingDates({ show }: { show: Spettacolo }) {
  await connection();
  const query = getSupabase()
    .from("events")
    .select("id, event_date, location, entry_type, ticket_link", { count: "exact" });

  const filtered = show.legacy_ref && show.legacy_ref !== show.id
    ? query.or(`show_reference.eq.${show.id},show_reference.eq.${show.legacy_ref}`)
    : query.eq("show_reference", show.id);

  const { data: events, error, count } = await filtered
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .overrideTypes<ShowEvent[], { merge: false }>();

  if (error || count === null || count !== events.length) {
    console.error("Errore nel recupero delle date dello spettacolo:", error ?? "Risultati incompleti");
    return <p role="alert" className="mt-8 lg:mt-0">Impossibile caricare le prossime date. Riprova più tardi.</p>;
  }

  if (!events.length) return null;

  return (
    <section aria-labelledby="upcoming-dates" className="mt-8 lg:mt-0">
      <AnimatedText as="h2" id="upcoming-dates" className="font-display text-2xl font-semibold text-dark-blue">Prossime date</AnimatedText>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-1">
        {events.map((event) => (
          <li key={event.id} className="flex flex-col items-start gap-4 rounded-2xl bg-white p-5">
            <EventDateLocation event={event} />
            <EventEntry event={event} />
            <Link
              href={`/calendario?mese=${monthKey(new Date(event.event_date))}#evento-${encodeURIComponent(event.id)}`}
              className="-my-3 py-3 font-sans text-sm font-semibold text-primary-blue underline underline-offset-4 hover:text-dark-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            >
              Vedi nel calendario
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const show = spettacoli.find((item) => item.id === slug);
  if (!show) return { title: "Spettacolo non trovato", robots: { index: false, follow: false } };

  return pageMetadata({
    title: show.title,
    description: show.description.replace(/\s+/g, " ").trim().slice(0, 160),
    path: `/lezioni-spettacolo/${show.id}`,
    image: show.image,
  });
}

export default async function SpettacoloPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const show = spettacoli.find((item) => item.id === slug);
  if (!show) notFound();
  const { subtitle, body } = splitShowDescription(show.description);
  const paragraphs = body.split(/\n\s*\n/).filter(Boolean);

  return (
    <main>
      <Hero
        title={show.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Lezioni-Spettacolo", href: "/lezioni-spettacolo" },
          { label: show.title },
        ]}
      />
      <section className="site-container py-12 sm:py-16 lg:has-[#upcoming-dates]:grid lg:has-[[data-dates-loading]]:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12">
        {subtitle && <AnimatedText as="h2" className="font-display text-2xl font-semibold text-dark-blue sm:text-3xl lg:col-start-1 lg:row-start-1">{subtitle}</AnimatedText>}
        <div className="empty:hidden lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Suspense fallback={<ShowDatesSkeleton />}>
            <UpcomingDates show={show} />
          </Suspense>
        </div>
        <div className="mt-8 max-w-[68ch] space-y-5 text-pretty text-lg leading-relaxed text-slate-700 lg:col-start-1 lg:row-start-2">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">{paragraph}</p>
          ))}
        </div>
      </section>
    </main>
  );
}
