import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class HijriCalendarByCityYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly city: string,
    readonly country: string,
    readonly state: string | null = null,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendarByCity/${this.year}`;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {
      city: this.city,
      country: this.country
    };

    if (this.state) {
      query.state = this.state;
    }

    return { ...query, ...this.options.toQuery() };
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
