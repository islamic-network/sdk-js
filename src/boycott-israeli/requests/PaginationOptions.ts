import type { QueryParams } from "../../http/types";

export class PaginationOptions {
  readonly limit?: number | null;
  readonly offset?: number | null;

  constructor(params: { limit?: number | null; offset?: number | null } = {}) {
    this.limit = params.limit ?? null;
    this.offset = params.offset ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.limit !== null && this.limit !== undefined) {
      query.limit = this.limit;
    }

    if (this.offset !== null && this.offset !== undefined) {
      query.offset = this.offset;
    }

    return query;
  }
}
