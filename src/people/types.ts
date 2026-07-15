import type { Envelope, ListEnvelope, LocalizedText, Meta, ProseMap, SearchEnvelope } from "../ilm/types";

/**
 * The kind of person. The contract enum is additive — more values may be
 * introduced — so unknown strings remain assignable.
 */
export type PersonKind =
  | "prophet"
  | "wali"
  | "family-of-the-prophet"
  | "companion"
  | "scholar"
  | "ruler"
  | "other"
  | (string & {});

/**
 * A `{ hijri, gregorian }` year pair (birth/death). Either calendar may be
 * omitted (pre-Hijra births have only `gregorian`; unknown years are absent).
 */
export interface YearPair {
  hijri?: number;
  gregorian?: number;
}

/** A person summary as returned by `/people` and embedded in sub-endpoints. */
export interface PersonSummary {
  slug: string;
  name: LocalizedText;
  honorific?: LocalizedText;
  kind: PersonKind;
  url: string;
}

/** The Hijri anniversary an event is observed on. */
export interface EventDate {
  month: number;
  day: number;
}

/** An event summary aggregated from the events domain. */
export interface EventPreview {
  slug: string;
  title: LocalizedText;
  date: EventDate;
  year?: YearPair;
  url: string;
}

/** A quote's original utterance. */
export interface QuoteOriginal {
  language: string;
  text: string;
}

/** A quote summary aggregated from the quotes domain. */
export interface QuotePreview {
  id: number;
  original: QuoteOriginal;
  url: string;
}

/** A story about the person, aggregated from the stories domain; `url` points into the stories API. */
export interface StoryRef {
  slug: string;
  title: LocalizedText;
  /** Publication date, `YYYY-MM-DD`. */
  published: string;
  url: string;
}

/** An aggregation block: count + a preview of up to 3 + the URL to the full list. */
export interface AggregationBlock<T> {
  total: number;
  url: string;
  preview: T[];
}

/**
 * `GET /people/{slug}` — the full person: biography plus what the ecosystem
 * knows about them. Aggregation blocks are omitted when the ecosystem has nothing.
 */
export interface PersonDetail {
  id: string;
  slug: string;
  url: string;
  name: LocalizedText;
  honorific?: LocalizedText;
  kind: PersonKind;
  birth?: YearPair;
  death?: YearPair;
  biography?: ProseMap;
  events?: AggregationBlock<EventPreview>;
  quotes?: AggregationBlock<QuotePreview>;
  stories?: AggregationBlock<StoryRef>;
}

/** `GET /people/{slug}/events` — the person's full event list. */
export interface PersonEventsData {
  person: PersonSummary;
  events: EventPreview[];
}

/** `GET /people/{slug}/quotes` — the person's full quote list. */
export interface PersonQuotesData {
  person: PersonSummary;
  quotes: QuotePreview[];
}

export interface PersonEventsResponse extends Envelope<PersonEventsData> {
  meta: Meta;
}

export interface PersonQuotesResponse extends Envelope<PersonQuotesData> {
  meta: Meta;
}

/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
export interface PeopleSearchResult {
  type: string;
  matched_in: string[];
  id: string;
  slug: string;
  name: LocalizedText;
  honorific?: LocalizedText;
  kind: PersonKind;
  url: string;
}

export type PeopleResponse = ListEnvelope<PersonSummary>;
export type PersonResponse = Envelope<PersonDetail>;
export type PeopleSearchResponse = SearchEnvelope<PeopleSearchResult>;
