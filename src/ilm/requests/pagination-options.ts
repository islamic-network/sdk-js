import type { QueryParams } from "../../http/types";

/**
 * Pagination for ilm list endpoints: `?page=` (default 1) and
 * `?limit=` (default 50, max 200).
 */
export class PaginationOptions {
  readonly page?: number | null;
  readonly limit?: number | null;

  constructor(params: { page?: number | null; limit?: number | null } = {}) {
    this.page = params.page ?? null;
    this.limit = params.limit ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.page !== null && this.page !== undefined) {
      query.page = this.page;
    }

    if (this.limit !== null && this.limit !== undefined) {
      query.limit = this.limit;
    }

    return query;
  }
}
