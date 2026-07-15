import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";
import { QuoteFilterOptions } from "./QuoteFilterOptions";

export class QuotesRequest {
  readonly filters: QuoteFilterOptions;
  readonly options: PaginationOptions;

  constructor(
    filters: QuoteFilterOptions = new QuoteFilterOptions(),
    options: PaginationOptions = new PaginationOptions()
  ) {
    this.filters = filters;
    this.options = options;
  }

  path(): string {
    return "/quotes";
  }

  toQuery(): QueryParams {
    return { ...this.filters.toQuery(), ...this.options.toQuery() };
  }
}
