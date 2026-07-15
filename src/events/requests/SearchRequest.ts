import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class SearchRequest {
  readonly options: PaginationOptions;

  /** @param query The search term; matching is diacritic-folded. */
  constructor(readonly query: string, options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return "/search";
  }

  toQuery(): QueryParams {
    return { q: this.query, ...this.options.toQuery() };
  }
}
