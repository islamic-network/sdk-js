import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "./PaginationOptions";

export class CategoryCompaniesRequest {
  readonly options: PaginationOptions;

  constructor(readonly slug: string, options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return `/categories/${encodeURIComponent(this.slug)}/companies`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
