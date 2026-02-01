import type { QueryParams } from "../../http/types";
import { SectionOptions } from "./SectionOptions";

export class ManzilRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/manzil/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
