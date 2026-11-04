import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class EventsRequest {
  readonly options: PaginationOptions;

  /** @param category Optional `?category=` filter, e.g. `"birth"`. */
  constructor(options: PaginationOptions = new PaginationOptions(), readonly category: string | null = null) {
    this.options = options;
  }

  path(): string {
    return "/events";
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.category) {
      query.category = this.category;
    }

    return { ...query, ...this.options.toQuery() };
  }
}
