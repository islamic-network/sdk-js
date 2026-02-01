import type { QueryParams } from "../../http/types";
import { PrayerTimesOptions } from "./PrayerTimesOptions";

export class CalendarByCoordinatesDateRangeRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly start: string,
    readonly end: string,
    readonly latitude: number,
    readonly longitude: number,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendar/from/${this.start}/to/${this.end}`;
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
