import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "./PaginationOptions";

export class SearchRequest {
  readonly options: PaginationOptions;

  constructor(readonly query: string, options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return `/search/${encodeURIComponent(this.query)}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
