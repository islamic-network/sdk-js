import type { QueryParams } from "../../http/types";
import { CalendarOptions } from "./CalendarOptions";

export class HToGCalendarRequest {
  readonly options: CalendarOptions;

  constructor(readonly month: number, readonly year: number, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hToGCalendar/${this.month}/${this.year}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
