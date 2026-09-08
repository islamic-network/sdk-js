import type { QueryParams } from "../../http/types";
import {
  CalendarMethod,
  ContentEncoding,
  GeocodingProvider,
  LatitudeAdjustmentMethod,
  PrayerCalculationMethod,
  PrayerMidnightMode,
  PrayerSchool,
  PrayerShafaq
} from "../enums";
import { PrayerTimesTune } from "./PrayerTimesTune";

export class PrayerTimesOptions {
  readonly method?: PrayerCalculationMethod | null;
  readonly shafaq?: PrayerShafaq | null;
  readonly tune?: PrayerTimesTune | null;
  readonly school?: PrayerSchool | null;
  readonly midnightMode?: PrayerMidnightMode | null;
  readonly timeZone?: string | null;
  readonly latitudeAdjustmentMethod?: LatitudeAdjustmentMethod | null;
  readonly calendarMethod?: CalendarMethod | null;
  readonly adjustment?: number | null;
  readonly iso8601?: boolean | null;
  readonly annual?: boolean | null;
  /**
   * Supply with `geocodingKey` to geocode addresses against your own provider
   * account. Doing so bills the lookup to you rather than to AlAdhan, and
   * returns the real co-ordinates in the response meta instead of masked
   * placeholders. Both must be given together or neither is sent.
   */
  readonly geocodingProvider?: GeocodingProvider | null;
  /** Your API key for `geocodingProvider`. */
  readonly geocodingKey?: string | null;
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(params: {
    method?: PrayerCalculationMethod | null;
    shafaq?: PrayerShafaq | null;
    tune?: PrayerTimesTune | null;
    school?: PrayerSchool | null;
    midnightMode?: PrayerMidnightMode | null;
    timeZone?: string | null;
    latitudeAdjustmentMethod?: LatitudeAdjustmentMethod | null;
    calendarMethod?: CalendarMethod | null;
    adjustment?: number | null;
    iso8601?: boolean | null;
    annual?: boolean | null;
    geocodingProvider?: GeocodingProvider | null;
    geocodingKey?: string | null;
    acceptEncoding?: ContentEncoding | null;
  } = {}) {
    this.method = params.method ?? null;
    this.shafaq = params.shafaq ?? null;
    this.tune = params.tune ?? null;
    this.school = params.school ?? null;
    this.midnightMode = params.midnightMode ?? null;
    this.timeZone = params.timeZone ?? null;
    this.latitudeAdjustmentMethod = params.latitudeAdjustmentMethod ?? null;
    this.calendarMethod = params.calendarMethod ?? null;
    this.adjustment = params.adjustment ?? null;
    this.iso8601 = params.iso8601 ?? null;
    this.annual = params.annual ?? null;
    this.geocodingProvider = params.geocodingProvider ?? null;
    this.geocodingKey = params.geocodingKey ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.method !== null && this.method !== undefined) {
      query.method = this.method;
    }
    if (this.shafaq !== null && this.shafaq !== undefined) {
      query.shafaq = this.shafaq;
    }
    if (this.tune) {
      query.tune = this.tune.toString();
    }
    if (this.school !== null && this.school !== undefined) {
      query.school = this.school;
    }
    if (this.midnightMode !== null && this.midnightMode !== undefined) {
      query.midnightMode = this.midnightMode;
    }
    if (this.timeZone) {
      query.timezonestring = this.timeZone;
    }
    if (this.latitudeAdjustmentMethod !== null && this.latitudeAdjustmentMethod !== undefined) {
      query.latitudeAdjustmentMethod = this.latitudeAdjustmentMethod;
    }
    if (this.calendarMethod !== null && this.calendarMethod !== undefined) {
      query.calendarMethod = this.calendarMethod;
    }
    if (this.adjustment !== null && this.adjustment !== undefined) {
      query.adjustment = this.adjustment;
    }
    if (this.iso8601 !== null && this.iso8601 !== undefined) {
      query.iso8601 = this.iso8601;
    }
    if (this.annual !== null && this.annual !== undefined) {
      query.annual = this.annual;
    }
    // Both or neither. The API rejects a provider without a key, and sending one
    // alone would only earn the caller a 400.
    if (this.geocodingProvider && this.geocodingKey) {
      query.geocodingProvider = this.geocodingProvider;
      query.geocodingKey = this.geocodingKey;
    }

    return query;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
