import type { QueryParams } from "../../http/types";
import { CalendarOptions } from "./CalendarOptions";

export class IslamicHolidaysByHijriYearRequest {
  readonly options: CalendarOptions;

  constructor(readonly year: number, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/islamicHolidaysByHijriYear/${this.year}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
