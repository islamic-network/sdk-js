import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class NextPrayerByCoordinatesRequest {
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
    return `/nextPrayer/${this.date}`;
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
