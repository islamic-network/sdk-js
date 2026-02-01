import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class CalendarByAddressDateRangeRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly start: string,
    readonly end: string,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendarByAddress/from/${this.start}/to/${this.end}`;
  }

  toQuery(): QueryParams {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
