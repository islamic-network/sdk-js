import type { QueryParams } from "../../http/types";
import { SectionOptions } from "./SectionOptions";

export class SurahByEditionsRequest {
  readonly options: SectionOptions;
  readonly editions: string[];

  constructor(readonly number: number, editions: string[] | string, options: SectionOptions = new SectionOptions()) {
    this.editions = Array.isArray(editions) ? editions : [editions];
    this.options = options;
  }

  path(): string {
    return `/surah/${this.number}/editions/${this.editions.join(",")}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
