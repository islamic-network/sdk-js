import type { Envelope, ListEnvelope, LocalizedText, ProseMap, SearchEnvelope } from "../ilm/types";

/** Language-keyed highlight chips, e.g. `{ "en": ["4 Rakʿahs", …] }`. */
export type Highlights = Record<string, string[]>;

/** A recommended time-of-day: stable machine `key` plus English display `label`. */
export interface PrayerTime {
  key: string;
  label: string;
}

/** A Hijri month reference (no URL) embedded in day/salaat records. */
export interface MonthRef {
  number: number;
  name: LocalizedText;
}

/** A Hijri month summary as returned by `/months`. */
export interface MonthSummary {
  number: number;
  name: LocalizedText;
  url: string;
}

/** A day record linked from a month detail. */
export interface MonthDayRef {
  number: number;
  slug: string;
  name: LocalizedText;
  url: string;
}

/** A prayer summary embedded in a month detail. */
export interface MonthSalaat {
  id: string;
  slug: string;
  name: LocalizedText;
  highlights?: Highlights;
  note?: string;
  url: string;
}

/** `GET /calendar/{month}` — month detail with its day records and prayers. */
export interface MonthDetail {
  number: number;
  name: LocalizedText;
  url: string;
  description?: ProseMap;
  days: MonthDayRef[];
  /** Days fixed by a weekday rule that fall in this month. */
  observances?: MonthObservance[];
  salaats: MonthSalaat[];
  salawaats: MonthRecitation[];
  adhkaars: MonthRecitation[];
  duas: MonthRecitation[];
}

/** A recitation recommended in a month (derived from the recitation→month link). */
export interface MonthRecitation {
  id: string;
  slug: string;
  name: LocalizedText;
  note?: string;
  url: string;
}

/** A day summary as returned by `/days`. */
export interface DaySummary {
  id: string;
  number: number;
  slug: string;
  month: MonthRef;
  name: LocalizedText;
  url: string;
}

/** An event observed on a day; `url` appears when it is a first-class events-API record. */
export interface DayEvent {
  title: LocalizedText;
  url?: string;
}

/** A prayer summary embedded in a day record, with its note and recommended times. */
export interface DaySalaat {
  id: string;
  slug: string;
  url: string;
  name: LocalizedText;
  highlights?: Highlights;
  note?: string;
  times?: PrayerTime[];
}

/** A full recitation (ṣalawāt / dhikr / duʿā) embedded in a day record. */
export interface DayRecitation {
  id: string;
  slug: string;
  url: string;
  name: LocalizedText;
  formula: string;
  translations?: LocalizedText;
  source?: string;
}

/**
 * `GET /calendar/{month}/{day}` — the full day. Every valid Hijri date
 * resolves: a date with no authored day record serves the unnamed variant,
 * where `id`/`slug`/`name` and the editorial prose are absent, the
 * date-matched events are present, and the devotional lists are empty.
 */
export interface DayDetail {
  /** Authored day records only. */
  id?: string;
  /** Authored day records only. */
  slug?: string;
  url: string;
  number: number;
  month: MonthSummary;
  /** Authored day records only. */
  name?: LocalizedText;
  description?: ProseMap;
  events?: DayEvent[];
  what_to_do?: ProseMap;
  salaats: DaySalaat[];
  salawaats: DayRecitation[];
  adhkaars: DayRecitation[];
  duas: DayRecitation[];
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

/** The next upcoming day record, as embedded in `/calendar/today`. */
export interface UpcomingDay {
  number: number;
  slug: string;
  month: MonthRef;
  name: LocalizedText;
  url: string;
}

/** `GET /calendar/today` — Gregorian → Hijri resolver with the day record (or null). */
export interface CalendarToday {
  date: CalendarDate;
  month: MonthSummary;
  day: DayDetail | null;
  next: UpcomingDay | null;
}

/** A day reference on a salaat summary. */
export interface SalaatDayRef {
  month: number;
  day: number;
  name: LocalizedText;
}

/** A prayer summary as returned by `/salaats`. */
export interface SalaatSummary {
  id: string;
  slug: string;
  name: LocalizedText;
  highlights?: Highlights;
  months: MonthRef[];
  days: SalaatDayRef[];
  url: string;
}

/** A month link on a salaat detail, with the note explaining the recommendation. */
export interface SalaatMonth extends MonthRef {
  note?: string;
  url: string;
}

/** A day link on a salaat detail, with note and recommended times. */
export interface SalaatDay {
  month: number;
  day: number;
  slug: string;
  name: LocalizedText;
  note?: string;
  times?: PrayerTime[];
  url: string;
}

/** `GET /salaats/{slug}` — the full prayer record. */
export interface SalaatDetail {
  id: string;
  slug: string;
  url: string;
  name: LocalizedText;
  highlights?: Highlights;
  description?: ProseMap;
  method?: ProseMap;
  months: SalaatMonth[];
  days: SalaatDay[];
}

/** A recitation summary (`/salawaats`, `/adhkaars`, `/duas`) — keeps `formula` so lists render alone. */
export interface RecitationSummary {
  id: string;
  slug: string;
  name: LocalizedText;
  formula: string;
  url: string;
}

/** A day this recitation is connected to. */
export interface RecitationDayRef {
  month: number;
  day: number;
  slug: string;
  name: LocalizedText;
  url: string;
}

/** A full recitation record (`/salawaats/{slug}`, `/adhkaars/{slug}`, `/duas/{slug}`). */
export interface RecitationDetail {
  id: string;
  slug: string;
  url: string;
  name: LocalizedText;
  formula: string;
  translations?: LocalizedText;
  /** Optional background/context, present only when authored in the CMS. */
  description?: ProseMap;
  source?: string;
  /** Months this recitation is linked to (same shape as a salaat's months). */
  months: RecitationMonth[];
  days?: RecitationDayRef[];
}

/** A month link on a recitation detail, with the junction note. */
export interface RecitationMonth extends MonthRef {
  note?: string;
  url: string;
}

/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
/**
 * Where an observance falls: the first or last given weekday of its month.
 * Resolve it against the Hijri calendar you use, so its method and any day
 * shift apply.
 */
export interface ObservanceRule {
  position: "first" | "last";
  weekday: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
}

/** `night`: kept the evening before the day the rule finds. `day`: kept on that day. */
export type Observed = "night" | "day";

/** An observance as embedded in a month detail. */
export interface MonthObservance {
  slug: string;
  observed: Observed;
  rule: ObservanceRule;
  name: LocalizedText;
  url: string;
}

/** An observance summary as returned by `/observances`. */
export interface ObservanceSummary extends MonthObservance {
  id: string;
  month: { number: number; name: LocalizedText };
}

/** A full observance (`/observances/{slug}`); recitations expand like a day's. */
export interface ObservanceDetail extends Omit<ObservanceSummary, "month"> {
  month: MonthSummary;
  timing?: LocalizedText;
  description?: ProseMap;
  what_to_do?: ProseMap;
  what_to_recite?: ProseMap;
  salaats: DaySalaat[];
  salawaats: DayRecitation[];
  adhkaars: DayRecitation[];
  duas: DayRecitation[];
}

export interface PraySearchResult {
  /** month, day, observance, salaat, salawaat, adhkaar or dua. */
  type: string;
  matched_in: string[];
  id: string;
  slug: string;
  name: LocalizedText;
  highlights?: Highlights;
  /** Days and observances. */
  month?: { number: number; name: LocalizedText };
  url: string;
}

export type MonthsResponse = Envelope<MonthSummary[]>;
export type MonthResponse = Envelope<MonthDetail>;
export type CalendarTodayResponse = Envelope<CalendarToday>;
export type DayResponse = Envelope<DayDetail>;
export type DaysResponse = ListEnvelope<DaySummary>;
export type ObservancesResponse = ListEnvelope<ObservanceSummary>;
export type ObservanceResponse = Envelope<ObservanceDetail>;
export type SalaatsResponse = ListEnvelope<SalaatSummary>;
export type SalaatResponse = Envelope<SalaatDetail>;
export type RecitationsResponse = ListEnvelope<RecitationSummary>;
export type RecitationResponse = Envelope<RecitationDetail>;
export type PraySearchResponse = SearchEnvelope<PraySearchResult>;
