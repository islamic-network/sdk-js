import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class HijriCalendarByCoordinatesMonthRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly month: number,
    readonly latitude: number,
    readonly longitude: number,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendar/${this.year}/${this.month}`;
  }

  toQuery(): QueryParams {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
