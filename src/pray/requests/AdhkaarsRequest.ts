import type { QueryParams } from "../../http/types";
import { PaginationOptions } from "../../ilm/requests/pagination-options";

export class AdhkaarsRequest {
  readonly options: PaginationOptions;

  constructor(options: PaginationOptions = new PaginationOptions()) {
    this.options = options;
  }

  path(): string {
    return "/adhkaars";
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }
}
