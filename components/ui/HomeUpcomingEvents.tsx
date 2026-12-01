import { connection } from "next/server";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import { EventRow } from "@/components/ui/EventDetails";
import { monthKey } from "@/lib/calendar-months";
import { getSupabase } from "@/lib/supabase";
import type { Event } from "@/types/database";

type HomeEvent = Pick<
  Event,
  "id" | "event_date" | "location" | "title" | "subtitle" | "image_url" | "performers" | "entry_type" | "ticket_link"
>;

const MAX_UPCOMING_EVENTS = 3;

export default async function HomeUpcomingEvents() {
  await connection();

  const { data, error } = await getSupabase()
    .from("events")
    .select("id, event_date, location, title, subtitle, image_url, performers, entry_type, ticket_link")
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .order("id", { ascending: true })
    .limit(MAX_UPCOMING_EVENTS)
    .overrideTypes<HomeEvent[], { merge: false }>();

  const events = !error && Array.isArray(data) ? data.slice(0, MAX_UPCOMING_EVENTS) : null;
  if (events === null) {
    console.error("Errore nel recupero del calendario:", error ?? "Risultati incompleti");
  }

  if (events?.length === 0) return null;

  return (
    <section aria-labelledby="home-events-title" className="site-container py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <AnimatedText as="h2" id="home-events-title" className="font-display text-4xl font-normal text-dark-blue sm:text-5xl">
          Prossimi eventi
        </AnimatedText>
        <Button href="/calendario" variant="secondary">Scopri il calendario</Button>
      </div>
      {events === null ? (
        <p role="alert" className="mt-6 text-slate-700">Impossibile caricare gli eventi. Riprova più tardi.</p>
      ) : (
        <ul className="mt-6 divide-y divide-gray-200">
          {events.map((event) => (
            <EventRow
              key={event.id}
              event={event}
              href={`/calendario?mese=${monthKey(new Date(event.event_date))}#evento-${encodeURIComponent(event.id)}`}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
