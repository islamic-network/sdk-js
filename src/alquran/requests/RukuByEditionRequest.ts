import type { QueryParams } from "../../http/types";
import { SectionOptions } from "./SectionOptions";

export class RukuByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/ruku/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
