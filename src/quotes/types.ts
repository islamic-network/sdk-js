import type { Envelope, ListEnvelope, LocalizedText, Meta, SearchEnvelope } from "../ilm/types";

/** The quote as uttered or written — the source of every translation. */
export interface QuoteOriginal {
  language: string;
  text: string;
}

/**
 * A translated rendition. `provenance` records how it was produced
 * (`claude-retranslation-from-en`, a translator credit, …) and is omitted
 * when unknown.
 */
export interface QuoteTranslation {
  text: string;
  provenance?: string;
}

/** The embedded person summary from the shared people registry. */
export interface QuoteAuthor {
  slug: string;
  name: LocalizedText;
  honorific?: LocalizedText;
  kind: string;
  url: string;
}

/**
 * A quote. `author` is omitted for anonymous and scriptural quotes — the
 * verbatim citation always survives in `source`. `tags` are shared-taxonomy
 * topic slugs, omitted while a quote is untagged.
 */
export interface Quote {
  id: number;
  url: string;
  original: QuoteOriginal;
  translations?: Record<string, QuoteTranslation>;
  author?: QuoteAuthor;
  tags?: string[];
  source: string;
}

/** A quote summary on `/people/{slug}/quotes`; the full renditions live at `/quotes/{id}`. */
export interface QuoteSummary {
  id: number;
  original: QuoteOriginal;
  source: string;
  url: string;
}

/** The person block on `/people/{slug}/quotes`; `registry` is the canonical record. */
export interface QuotesPersonRef {
  slug: string;
  name: LocalizedText;
  honorific?: LocalizedText;
  kind: string;
  registry: string;
}

/** `GET /people/{slug}/quotes` — a person's quotes. */
export interface PersonQuotesData {
  person: QuotesPersonRef;
  quotes: QuoteSummary[];
}

export interface PersonQuotesResponse extends Envelope<PersonQuotesData> {
  meta: Meta;
}

/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
export interface QuotesSearchResult {
  type: string;
  matched_in: string[];
  id: number;
  original: QuoteOriginal;
  source: string;
  url: string;
}

export type QuotesResponse = ListEnvelope<Quote>;
export type QuoteResponse = Envelope<Quote>;
export type QuotesSearchResponse = SearchEnvelope<QuotesSearchResult>;
