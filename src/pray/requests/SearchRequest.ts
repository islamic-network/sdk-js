import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class SearchRequest {
  readonly options: PaginationOptions;

  /**
   * @param query The search term; matching is diacritic-folded.
   * @param options Pagination.
   * @param type Optional comma-separated collection filter, e.g. `"salaats,adhkaars"`.
   */
  constructor(
    readonly query: string,
    options: PaginationOptions = new PaginationOptions(),
    readonly type: string | null = null
  ) {
    this.options = options;
  }

  path(): string {
    return "/search";
  }

  toQuery(): QueryParams {
    const query: QueryParams = { q: this.query };

    if (this.type) {
      query.type = this.type;
    }

    return { ...query, ...this.options.toQuery() };
  }
}
