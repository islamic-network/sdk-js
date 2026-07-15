import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class PersonEventsRequest {
  readonly options: PaginationOptions;

  constructor(readonly slug: string, options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return `/people/${encodeURIComponent(this.slug)}/events`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
