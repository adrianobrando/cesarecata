export const runtime = 'edge';

import { connection } from "next/server";
import { Suspense } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import CalendarEventScroll from "@/components/ui/CalendarEventScroll";
import { EventRow } from "@/components/ui/EventDetails";
import Hero from "@/components/ui/Hero";
import { EventListSkeleton } from "@/components/ui/Skeleton";
import { formatMonth, isCalendarMonth, monthKey, monthStartUtc, shiftMonth } from "@/lib/calendar-months";
import { getSupabase } from "@/lib/supabase";
import { pageMetadata } from "@/lib/site";
import type { Event } from "@/types/database";

type CalendarEvent = Pick<
  Event,
  "id" | "event_date" | "location" | "title" | "subtitle" | "image_url" | "performers" | "entry_type" | "ticket_link"
>;

async function EventList({ months }: { months: string[] }) {
  const supabase = getSupabase();
  const events: CalendarEvent[] = [];
  let total: number;

  do {
    const { data, error, count } = await supabase
      .from("events")
      .select("id, event_date, location, title, subtitle, image_url, performers, entry_type, ticket_link", { count: "exact" })
      .gte("event_date", monthStartUtc(months[0]))
      .lt("event_date", monthStartUtc(shiftMonth(months[0], 3)))
      .order("event_date", { ascending: true })
      .order("id", { ascending: true })
      .range(events.length, events.length + 999)
      .overrideTypes<CalendarEvent[], { merge: false }>();

    if (error || count === null || (data.length === 0 && events.length < count)) {
      console.error("Errore nel recupero del calendario:", error ?? "Risultati incompleti");
      return <p role="alert">Impossibile caricare gli eventi. Riprova più tardi.</p>;
    }

    events.push(...data);
    total = count;
  } while (events.length < total);

  const groupedEvents = new Map(months.map((month) => [month, [] as CalendarEvent[]]));
  for (const event of events) {
    const group = groupedEvents.get(monthKey(new Date(event.event_date)));
    if (!group) {
      console.error("Evento fuori dall'intervallo del calendario:", event.id);
      return <p role="alert">Impossibile caricare gli eventi. Riprova più tardi.</p>;
    }
    group.push(event);
  }

  return (
    <>
      {events.length === 0 && (
        <p className="rounded-2xl bg-white px-6 py-6 text-center text-lg text-dark-blue text-pretty">
          Nessun evento in questo periodo. Usa le frecce per cercare in altri mesi.
        </p>
      )}
      {Array.from(groupedEvents, ([month, monthEvents]) => (
        <section key={month} aria-labelledby={`mese-${month}`} className="mt-10">
          <AnimatedText as="h2" id={`mese-${month}`} className="mb-6 font-display text-3xl font-semibold text-dark-blue">
            {formatMonth(month)}
          </AnimatedText>
          {monthEvents.length === 0 ? (
            <p className="text-slate-700">Nessun evento in programma per questo mese</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {monthEvents.map((event) => (
                <EventRow key={event.id} id={`evento-${event.id}`} event={event} />
              ))}
              <CalendarEventScroll key={months[0]} />
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

async function CalendarContent({ searchParams }: { searchParams: Promise<{ mese?: string | string[] }> }) {
  await connection();
  const requestedMonth = (await searchParams).mese;
  const start = requestedMonth === undefined ? monthKey(new Date()) : requestedMonth;

  if (!isCalendarMonth(start)) {
    return (
      <div role="alert">
        <p>Il mese indicato non è valido. Usa il formato AAAA-MM.</p>
        <Button href="/calendario" className="mt-4">Torna al mese corrente</Button>
      </div>
    );
  }

  const months = [start, shiftMonth(start, 1), shiftMonth(start, 2)];
  const previous = shiftMonth(start, -3);
  const next = shiftMonth(start, 3);

  return (
    <>
      <EventList months={months} />
      <nav aria-label="Navigazione del calendario" className="mt-10 flex flex-wrap items-center justify-center gap-4">
        {isCalendarMonth(previous) ? (
          <Button variant="secondary" href={`/calendario?mese=${previous}`}>← 3 Mesi Precedenti</Button>
        ) : (
          <Button variant="secondary" disabled>← 3 Mesi Precedenti</Button>
        )}
        {isCalendarMonth(next) ? (
          <Button variant="secondary" href={`/calendario?mese=${next}`}>3 Mesi Successivi →</Button>
        ) : (
          <Button variant="secondary" disabled>3 Mesi Successivi →</Button>
        )}
      </nav>
    </>
  );
}

export const metadata = pageMetadata({
  title: "Calendario eventi",
  description:
    "Il calendario degli appuntamenti di Cesare Catà: scopri le prossime date di spettacoli, lezioni e incontri.",
  path: "/calendario",
});

export default function CalendarioPage({ searchParams }: { searchParams: Promise<{ mese?: string | string[] }> }) {
  return (
    <main>
      <Hero
        title="Calendario spettacoli"
        subtitle="Scopri i prossimi appuntamenti"
      />
      <section aria-label="Prossimi spettacoli" className="site-container py-10 sm:py-14">
        <Suspense fallback={<EventListSkeleton />}>
          <CalendarContent searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
