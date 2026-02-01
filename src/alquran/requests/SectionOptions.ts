import type { QueryParams } from "../../http/types";
import { ContentEncoding } from "../enums";

export class SectionOptions {
  readonly offset?: number | null;
  readonly limit?: number | null;
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(params: { offset?: number | null; limit?: number | null; acceptEncoding?: ContentEncoding | null } = {}) {
    this.offset = params.offset ?? null;
    this.limit = params.limit ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.offset !== null && this.offset !== undefined) {
      query.offset = this.offset;
    }
    if (this.limit !== null && this.limit !== undefined) {
      query.limit = this.limit;
    }

    return query;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
