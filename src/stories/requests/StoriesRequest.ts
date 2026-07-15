import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class StoriesRequest {
  readonly tag: string | null;
  readonly person: string | null;
  readonly options: PaginationOptions;

  /**
   * @param filters Optional `?tag=<slug>` and `?person=<slug>` filters.
   * @param options Pagination.
   */
  constructor(
    filters: { tag?: string | null; person?: string | null } = {},
    options: PaginationOptions = new PaginationOptions()
  ) {
    this.tag = filters.tag ?? null;
    this.person = filters.person ?? null;
    this.options = options;
  }

  path(): string {
    return "/stories";
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.tag) {
      query.tag = this.tag;
    }

    if (this.person) {
      query.person = this.person;
    }

    return { ...query, ...this.options.toQuery() };
  }
}
