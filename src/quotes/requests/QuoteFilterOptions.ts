import type { QueryParams } from "../../http/types";

/**
 * Filters shared by `GET /quotes` and `GET /quotes/random`:
 * `?author=<slug>`, `?tag=<slug>`, `?lang=<code>` (only quotes having that
 * rendition), `?original=<code>`.
 */
export class QuoteFilterOptions {
  readonly author: string | null;
  readonly tag: string | null;
  readonly lang: string | null;
  readonly original: string | null;

  constructor(
    params: {
      author?: string | null;
      tag?: string | null;
      lang?: string | null;
      original?: string | null;
    } = {}
  ) {
    this.author = params.author ?? null;
    this.tag = params.tag ?? null;
    this.lang = params.lang ?? null;
    this.original = params.original ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.author) {
      query.author = this.author;
    }

    if (this.tag) {
      query.tag = this.tag;
    }

    if (this.lang) {
      query.lang = this.lang;
    }

    if (this.original) {
      query.original = this.original;
    }

    return query;
  }
}
