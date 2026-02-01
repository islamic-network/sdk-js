import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "./PaginationOptions";

export class CategoriesRequest {
  readonly options: PaginationOptions;

  constructor(options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return "/categories";
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
