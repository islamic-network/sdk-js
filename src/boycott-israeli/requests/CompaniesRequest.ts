import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "./PaginationOptions";

export class CompaniesRequest {
  readonly options: PaginationOptions;

  constructor(options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return "/companies";
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
