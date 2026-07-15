import type { Envelope, ListEnvelope, LocalizedText, ProseMap, SearchEnvelope } from "../ilm/types";

/** The story's artwork, a Directus asset served through `/assets/{id}`. */
export interface StoryImage {
  id: string;
  url: string;
  /** Language-keyed alt text (a plain-string map like `title`); omitted when the CMS has none. */
  alt?: LocalizedText;
}

/** An embedded person summary from the shared registry. */
export interface StoryPerson {
  slug: string;
  name: LocalizedText;
  url: string;
}

/**
 * A story summary as returned by `/stories` (no body), newest first.
 * `tags` are shared-taxonomy topic slugs; people are registry links, never tags.
 */
export interface StorySummary {
  slug: string;
  url: string;
  /** Publication date, `YYYY-MM-DD`. */
  published: string;
  title: LocalizedText;
  description?: LocalizedText;
  image?: StoryImage;
  tags?: string[];
  source?: string;
  people?: StoryPerson[];
}

/** `GET /stories/{slug}` — the full story with body. */
export interface StoryDetail extends StorySummary {
  body: ProseMap;
}

/** A topic tag with its story count; `url` is this API's filtered story list. */
export interface StoryTag {
  slug: string;
  name: string;
  stories: number;
  url: string;
}

/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
export interface StoriesSearchResult {
  type: string;
  matched_in: string[];
  slug: string;
  title: LocalizedText;
  published: string;
  url: string;
}

export type StoriesResponse = ListEnvelope<StorySummary>;
export type StoryResponse = Envelope<StoryDetail>;
export type TagsResponse = ListEnvelope<StoryTag>;
export type StoriesSearchResponse = SearchEnvelope<StoriesSearchResult>;
