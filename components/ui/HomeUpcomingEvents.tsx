import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import { EventDateLocation, EventEntry } from "@/components/ui/EventDetails";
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
        <ul className={`mt-6 grid gap-4 ${events.length > 1 ? "md:grid-cols-2" : ""} ${events.length > 2 ? "xl:grid-cols-3" : ""}`}>
          {events.map((event) => (
            <li key={event.id} className="min-w-0">
              <article className={`flex h-full flex-col gap-4 rounded-2xl bg-white p-5 [overflow-wrap:anywhere] sm:p-6 ${events.length === 1 ? "lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-6" : ""}`}>
                <div className="flex items-start gap-4">
                  {event.image_url && (
                    <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg bg-light-blue">
                      <Image src={event.image_url} alt="" fill unoptimized sizes="5rem" className="object-cover" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="break-words font-display text-xl font-semibold leading-tight text-dark-blue">
                      <Link
                        href={`/calendario?mese=${monthKey(new Date(event.event_date))}#evento-${encodeURIComponent(event.id)}`}
                        className="block min-h-11 break-words py-2 underline decoration-primary-blue/40 underline-offset-4 hover:decoration-primary-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                      >
                        {event.title}
                      </Link>
                    </h3>
                    {event.subtitle && <p className="mt-1 text-pretty text-sm leading-snug text-slate-700">{event.subtitle}</p>}
                    {event.performers && <p className="mt-2 text-pretty text-sm leading-snug text-slate-600">{event.performers}</p>}
                  </div>
                </div>
                <EventDateLocation event={event} compact />
                <div className={events.length === 1 ? "mt-auto lg:mt-0" : "mt-auto"}><EventEntry event={event} compact /></div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
