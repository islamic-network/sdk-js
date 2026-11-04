import type { Envelope, ListEnvelope, LocalizedText, Meta, ProseMap, SearchEnvelope } from "../ilm/types";

/**
 * What kind of occasion an event is. Optional on every event (absent until
 * categorised). The contract enum is additive — more values may be
 * introduced — so unknown strings remain assignable.
 */
export type EventCategory =
  | "observance"
  | "birth"
  | "passing"
  | "historical"
  | (string & {});

/** The Hijri anniversary an event is observed on — the calendar key. */
export interface EventDate {
  month: number;
  day: number;
}

/**
 * When an event actually happened. Either calendar's year may be omitted
 * (pre-Hijra events have only `gregorian`); timeless anniversaries omit
 * `year` entirely.
 */
export interface EventYear {
  hijri?: number;
  gregorian?: number;
}

/** A person link carrying the ecosystem-wide slug; `url` points into the people registry. */
export interface EventPerson {
  slug: string;
  name: LocalizedText;
  url: string;
}

/** Cross-links into sibling APIs; `day` is the pray API's record for the observed date. */
export interface EventLinks {
  day?: string;
}

/** An event summary as returned by `/events` (no people/description). */
export interface EventSummary {
  slug: string;
  title: LocalizedText;
  category?: EventCategory;
  date: EventDate;
  year?: EventYear;
  url: string;
}

/** `GET /events/{slug}` — the full event. */
export interface EventDetail {
  id: string;
  slug: string;
  url: string;
  title: LocalizedText;
  category?: EventCategory;
  date: EventDate;
  year?: EventYear;
  description?: ProseMap;
  people?: EventPerson[];
  source?: string;
  links?: EventLinks;
}

/** An event item on the day/today calendar endpoints (the date is the path). */
export interface CalendarEvent {
  slug: string;
  title: LocalizedText;
  category?: EventCategory;
  year?: EventYear;
  people?: EventPerson[];
  url: string;
}

/** An event item on the month calendar endpoint — same shape plus its date. */
export interface CalendarMonthEvent extends CalendarEvent {
  date: EventDate;
}

/** A Hijri month reference. */
export interface MonthRef {
  number: number;
  name: LocalizedText;
}

export interface HijriDate {
  year: number;
  month: number;
  day: number;
}

export interface CalendarDate {
  gregorian: string;
  hijri: HijriDate;
}

/** `GET /calendar/{month}/{day}` — events observed on a Hijri day. */
export interface CalendarDay {
  date: EventDate;
  month: MonthRef;
  events: CalendarEvent[];
  links?: EventLinks;
}

/** `GET /calendar/{month}` — events observed in a Hijri month. */
export interface CalendarMonth {
  month: MonthRef;
  events: CalendarMonthEvent[];
}

/**
 * `GET /calendar/today` — Gregorian → Hijri resolver. `month` and `next` are
 * contractually present even when null; `next` is the next upcoming event, wrapping.
 */
export interface CalendarToday {
  date: CalendarDate;
  month: MonthRef | null;
  events: CalendarEvent[];
  links?: EventLinks;
  next: EventSummary | null;
}

/** A person referenced by events, as returned by `/people`; `registry` is the canonical record. */
export interface EventsPersonSummary {
  slug: string;
  name: LocalizedText;
  events: number;
  url: string;
  registry: string;
}

/** The person block on `/people/{slug}/events`. */
export interface PersonRef {
  slug: string;
  name: LocalizedText;
  registry: string;
}

/** `GET /people/{slug}/events` — events involving a person. */
export interface PersonEventsData {
  person: PersonRef;
  events: EventSummary[];
}

export interface PersonEventsResponse extends Envelope<PersonEventsData> {
  meta: Meta;
}

/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
export interface EventsSearchResult {
  type: string;
  matched_in: string[];
  id: string;
  slug: string;
  title: LocalizedText;
  category?: EventCategory;
  date: EventDate;
  year?: EventYear;
  url: string;
}

export type EventsResponse = ListEnvelope<EventSummary>;
export type EventResponse = Envelope<EventDetail>;
export type CalendarDayResponse = Envelope<CalendarDay>;
export type CalendarMonthResponse = Envelope<CalendarMonth>;
export type CalendarTodayResponse = Envelope<CalendarToday>;
export type EventsPeopleResponse = ListEnvelope<EventsPersonSummary>;
export type EventsSearchResponse = SearchEnvelope<EventsSearchResult>;
