import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class HijriCalendarByAddressMonthRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly month: number,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendarByAddress/${this.year}/${this.month}`;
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
