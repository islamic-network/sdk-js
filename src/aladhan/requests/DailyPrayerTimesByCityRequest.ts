import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class DailyPrayerTimesByCityRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly date: string,
    readonly city: string,
    readonly country: string,
    readonly state: string | null = null,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/timingsByCity/${this.date}`;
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
