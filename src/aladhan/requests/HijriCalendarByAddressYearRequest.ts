import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class HijriCalendarByAddressYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(readonly year: number, readonly address: string, options: PrayerTimesOptions = new PrayerTimesOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendarByAddress/${this.year}`;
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
