import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class DailyPrayerTimesByAddressRequest {
  readonly options: PrayerTimesOptions;

  constructor(readonly date: string, readonly address: string, options: PrayerTimesOptions = new PrayerTimesOptions()) {
    this.options = options;
  }

  path(): string {
    return `/timingsByAddress/${this.date}`;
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
