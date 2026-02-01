import type { QueryParams } from "../../http/types";
import { CalendarOptions } from "./CalendarOptions";

export class HToGRequest {
  readonly options: CalendarOptions;

  constructor(readonly date: string, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hToG/${this.date}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
