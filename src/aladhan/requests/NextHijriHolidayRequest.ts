import type { QueryParams } from "../../http/types";
import { CalendarOptions } from "./CalendarOptions";

export class NextHijriHolidayRequest {
  readonly options: CalendarOptions;

  constructor(options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return "/nextHijriHoliday";
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
