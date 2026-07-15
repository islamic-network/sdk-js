import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class PeopleRequest {
  readonly options: PaginationOptions;

  /** @param kind Optional `?kind=` filter, e.g. `"companion"`. */
  constructor(readonly kind: string | null = null, options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return "/people";
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.kind) {
      query.kind = this.kind;
    }

    return { ...query, ...this.options.toQuery() };
  }
}
