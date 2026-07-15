/**
 * Shared conventions for the ilm content APIs
 * (pray, events, people, quotes, stories — `<name>.api.islamic.network`).
 *
 * Every response is an envelope `{ code, status, data }`; list endpoints add a
 * `meta` pagination sibling. Prose fields are maps of BCP 47 language code to
 * `{ raw, html }` renditions (`raw` is the authored Markdown). Optional or
 * empty fields are omitted from the JSON entirely — never `null`, never `""`.
 */

/** Pagination block carried by list endpoints alongside `data`. */
export interface Meta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

/** A prose rendition: `raw` is the authored Markdown, `html` is rendered from it. */
export interface Prose {
  raw: string;
  html: string;
}

/** Language-keyed prose, e.g. `{ "en": { raw, html } }`. Keys are BCP 47 tags. */
export type ProseMap = Record<string, Prose>;

/**
 * Language-keyed strings (names, titles, honorifics, translations).
 * Keys are BCP 47 tags: `ar`, `en`, `ur`, … and `ar-Latn` for transliteration.
 */
export type LocalizedText = Record<string, string>;

/** The `{ code, status, data }` envelope every ilm API response is wrapped in. */
export interface Envelope<T> {
  code: number;
  status: string;
  data: T;
}

/** A paginated list envelope: `data` is the array, `meta` the pagination block. */
export interface ListEnvelope<T> extends Envelope<T[]> {
  meta: Meta;
}

/** The `data` object returned by every ilm `/search?q=` endpoint. */
export interface SearchData<T> {
  query: string;
  total: number;
  results: T[];
}

/** Search responses carry `meta` alongside the `{ query, total, results }` data. */
export interface SearchEnvelope<T> extends Envelope<SearchData<T>> {
  meta: Meta;
}
