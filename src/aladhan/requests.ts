import type { QueryParams } from "../http/types";
import {
  CalendarMethod,
  ContentEncoding,
  LatitudeAdjustmentMethod,
  PrayerCalculationMethod,
  PrayerMidnightMode,
  PrayerSchool,
  PrayerShafaq
} from "./enums";

export class PrayerTimesTune {
  readonly imsak: number;
  readonly fajr: number;
  readonly sunrise: number;
  readonly dhuhr: number;
  readonly asr: number;
  readonly maghrib: number;
  readonly sunset: number;
  readonly isha: number;
  readonly midnight: number;

  constructor(params: {
    imsak: number;
    fajr: number;
    sunrise: number;
    dhuhr: number;
    asr: number;
    maghrib: number;
    sunset: number;
    isha: number;
    midnight: number;
  }) {
    this.imsak = params.imsak;
    this.fajr = params.fajr;
    this.sunrise = params.sunrise;
    this.dhuhr = params.dhuhr;
    this.asr = params.asr;
    this.maghrib = params.maghrib;
    this.sunset = params.sunset;
    this.isha = params.isha;
    this.midnight = params.midnight;
  }

  toString(): string {
    return [
      this.imsak,
      this.fajr,
      this.sunrise,
      this.dhuhr,
      this.asr,
      this.maghrib,
      this.sunset,
      this.isha,
      this.midnight
    ].join(",");
  }
}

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
  readonly x7xApiKey?: string | null;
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
    x7xApiKey?: string | null;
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
    this.x7xApiKey = params.x7xApiKey ?? null;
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
    if (this.x7xApiKey) {
      query.x7xapikey = this.x7xApiKey;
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

export class CalendarOptions {
  readonly calendarMethod?: CalendarMethod | null;
  readonly adjustment?: number | null;
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(params: {
    calendarMethod?: CalendarMethod | null;
    adjustment?: number | null;
    acceptEncoding?: ContentEncoding | null;
  } = {}) {
    this.calendarMethod = params.calendarMethod ?? null;
    this.adjustment = params.adjustment ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.calendarMethod !== null && this.calendarMethod !== undefined) {
      query.calendarMethod = this.calendarMethod;
    }
    if (this.adjustment !== null && this.adjustment !== undefined) {
      query.adjustment = this.adjustment;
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

export class DailyPrayerTimesByAddressRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly date: string,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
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

export class NextPrayerByAddressRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly date: string,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/nextPrayerByAddress/${this.date}`;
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

export class GregorianCalendarByCoordinatesYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly latitude: number,
    readonly longitude: number,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendar/${this.year}`;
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

export class GregorianCalendarByCoordinatesMonthRequest {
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
    return `/calendar/${this.year}/${this.month}`;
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

export class HijriCalendarByCoordinatesYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly latitude: number,
    readonly longitude: number,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendar/${this.year}`;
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

export class GregorianCalendarByAddressYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendarByAddress/${this.year}`;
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

export class GregorianCalendarByAddressMonthRequest {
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
    return `/calendarByAddress/${this.year}/${this.month}`;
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

export class CalendarByAddressDateRangeRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly start: string,
    readonly end: string,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendarByAddress/from/${this.start}/to/${this.end}`;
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

export class HijriCalendarByAddressYearRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly address: string,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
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

export class GregorianCalendarByCityYearRequest {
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
    return `/calendarByCity/${this.year}`;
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

export class GregorianCalendarByCityMonthRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly month: number,
    readonly city: string,
    readonly country: string,
    readonly state: string | null = null,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendarByCity/${this.year}/${this.month}`;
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

export class CalendarByCityDateRangeRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly start: string,
    readonly end: string,
    readonly city: string,
    readonly country: string,
    readonly state: string | null = null,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/calendarByCity/from/${this.start}/to/${this.end}`;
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

export class HijriCalendarByCityMonthRequest {
  readonly options: PrayerTimesOptions;

  constructor(
    readonly year: number,
    readonly month: number,
    readonly city: string,
    readonly country: string,
    readonly state: string | null = null,
    options: PrayerTimesOptions = new PrayerTimesOptions()
  ) {
    this.options = options;
  }

  path(): string {
    return `/hijriCalendarByCity/${this.year}/${this.month}`;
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

export class AsmaAlHusnaAllRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/asmaAlHusna";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class AsmaAlHusnaByNumberRequest {
  readonly numbers: number[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(numbers: number[], acceptEncoding: ContentEncoding | null = null) {
    if (numbers.length === 0) {
      throw new Error("At least one number is required.");
    }

    for (const value of numbers) {
      if (!Number.isInteger(value) || value < 1 || value > 99) {
        throw new Error("Numbers must be integers between 1 and 99.");
      }
    }

    this.numbers = [...numbers];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/asmaAlHusna/${this.numbers.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class QiblaDirectionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(
    readonly latitude: number,
    readonly longitude: number,
    acceptEncoding: ContentEncoding | null = null
  ) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/qibla/${this.latitude}/${this.longitude}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class QiblaCompassRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(
    readonly latitude: number,
    readonly longitude: number,
    acceptEncoding: ContentEncoding | null = null
  ) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/qibla/${this.latitude}/${this.longitude}/compass`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class GToHCalendarRequest {
  readonly options: CalendarOptions;

  constructor(readonly month: number, readonly year: number, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/gToHCalendar/${this.month}/${this.year}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class HToGCalendarRequest {
  readonly options: CalendarOptions;

  constructor(readonly month: number, readonly year: number, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hToGCalendar/${this.month}/${this.year}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class GToHRequest {
  readonly options: CalendarOptions;

  constructor(readonly date: string, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/gToH/${this.date}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class HToGRequest {
  readonly options: CalendarOptions;

  constructor(readonly date: string, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hToG/${this.date}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class NextHijriHolidayRequest {
  readonly options: CalendarOptions;

  constructor(options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return "/nextHijriHoliday";
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class IslamicYearFromGregorianForRamadanRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly year: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/islamicYearFromGregorianForRamadan/${this.year}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class HijriHolidaysRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly day: number, readonly month: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/hijriHolidays/${this.day}/${this.month}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class IslamicHolidaysByHijriYearRequest {
  readonly options: CalendarOptions;

  constructor(readonly year: number, options: CalendarOptions = new CalendarOptions()) {
    this.options = options;
  }

  path(): string {
    return `/islamicHolidaysByHijriYear/${this.year}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
