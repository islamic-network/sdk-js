import type { QueryParams } from "../../http/types";
import { QuoteFilterOptions } from "./QuoteFilterOptions";

export class RandomQuoteRequest {
  readonly filters: QuoteFilterOptions;

  constructor(filters: QuoteFilterOptions = new QuoteFilterOptions()) {
    this.filters = filters;
  }

  path(): string {
    return "/quotes/random";
  }

  toQuery(): QueryParams {
    return this.filters.toQuery();
  }
}
