import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Event } from "@/types/database";

type EventRowData = Pick<Event, "event_date" | "location" | "title" | "entry_type" | "ticket_link"> &
  Partial<Pick<Event, "subtitle" | "performers">>;

const dateOptions = { timeZone: "Europe/Rome" } as const;
const timeFormatter = new Intl.DateTimeFormat("it-IT", {
  ...dateOptions,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function EventRow({
  event,
  id,
  href,
  showCalendarLabel = false,
}: {
  event: EventRowData;
  id?: string;
  href?: string;
  showCalendarLabel?: boolean;
}) {
  const fullDate = formatDate(event.event_date);
  const date = new Date(event.event_date);

  return (
    <li id={id} className="@container relative scroll-mt-24 border-b border-primary-blue/15 py-6 focus-within:ring-2 focus-within:ring-primary-blue">
      {href && (
        <Link href={href} className="absolute inset-0 z-10" aria-label={`${event.title}: ${fullDate}, vedi nel calendario`} />
      )}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3 @3xl:grid-cols-[7rem_minmax(0,1.3fr)_minmax(0,1fr)_auto] @3xl:items-center @3xl:gap-x-8">
        <time dateTime={event.event_date} aria-label={fullDate} className="row-span-3 flex w-28 flex-col items-center rounded-2xl bg-light-blue px-2 py-3 text-center font-sans text-dark-blue @3xl:row-span-1">
          <span className="text-xs font-semibold uppercase leading-tight">
            {date.toLocaleDateString("it-IT", { ...dateOptions, weekday: "long" })}
          </span>
          <span className="font-display text-5xl font-semibold leading-none tabular-nums">
            {date.toLocaleDateString("it-IT", { ...dateOptions, day: "2-digit" })}
          </span>
          <span className="text-xs font-semibold uppercase leading-tight">
            {date.toLocaleDateString("it-IT", { ...dateOptions, month: "long" })}
          </span>
          <span className="mt-1 text-xs leading-tight">{date.toLocaleDateString("it-IT", { ...dateOptions, year: "numeric" })} · Ore {timeFormatter.format(date)}</span>
        </time>
        <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
          <h3 className="break-words font-display text-xl font-semibold leading-tight text-dark-blue">{event.title}</h3>
          {event.subtitle && <p className="mt-1 font-sans text-base leading-snug text-dark-blue">{event.subtitle}</p>}
          {event.performers && <p className="mt-2 font-sans text-sm leading-snug text-slate-700">{event.performers}</p>}
          {showCalendarLabel && <span className="mt-1 inline-block text-sm font-semibold text-primary-blue underline underline-offset-4">Vedi nel calendario</span>}
        </div>
        {event.location && (
          <div className="col-start-2 flex min-w-0 items-start gap-2 font-sans text-base leading-snug text-dark-blue @3xl:col-start-3 @3xl:row-start-1">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0 text-primary-blue">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span className="[overflow-wrap:anywhere]">{event.location}</span>
          </div>
        )}
        <div className="col-start-2 flex font-sans text-sm font-semibold @3xl:col-start-4 @3xl:row-start-1 @3xl:justify-end">
          {event.entry_type === "libero" ? (
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1.5 text-green-800">Ingresso Libero</span>
          ) : event.ticket_link ? (
            <a href={event.ticket_link} className="relative z-20 inline-flex min-h-11 items-center text-primary-blue hover:text-dark-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue">
              <span aria-hidden="true" className="mr-2 text-lg">»</span> Acquista biglietti
            </a>
          ) : (
            <span className="text-primary-blue">Ingresso a pagamento</span>
          )}
        </div>
      </div>
    </li>
  );
}
