import type { QueryParams } from "../../http/types";
import { CalendarOptions } from "./CalendarOptions";

export class GToHRequest {
  readonly options: CalendarOptions;

  constructor(readonly date: string, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/gToH/${this.date}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
