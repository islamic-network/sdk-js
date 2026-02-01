import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class DailyPrayerTimesByCoordinatesRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly date: string,
    readonly latitude: number,
    readonly longitude: number,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/timings/${this.date}`;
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
