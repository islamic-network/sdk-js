import type { HttpClient } from "../http/http-client";
import type {
  NextPrayerResponse,
  PrayerCalendarMonthResponse,
  PrayerCalendarYearResponse,
  PrayerMethodsResponse,
  PrayerTimesResponse
} from "./types";
import type {
  CalendarByAddressDateRangeRequest,
  CalendarByCityDateRangeRequest,
  CalendarByCoordinatesDateRangeRequest,
  DailyPrayerTimesByAddressRequest,
  DailyPrayerTimesByCityRequest,
  DailyPrayerTimesByCoordinatesRequest,
  GregorianCalendarByAddressMonthRequest,
  GregorianCalendarByAddressYearRequest,
  GregorianCalendarByCityMonthRequest,
  GregorianCalendarByCityYearRequest,
  GregorianCalendarByCoordinatesMonthRequest,
  GregorianCalendarByCoordinatesYearRequest,
  HijriCalendarByAddressMonthRequest,
  HijriCalendarByAddressYearRequest,
  HijriCalendarByCityMonthRequest,
  HijriCalendarByCityYearRequest,
  HijriCalendarByCoordinatesMonthRequest,
  HijriCalendarByCoordinatesYearRequest,
  NextPrayerByAddressRequest,
  NextPrayerByCoordinatesRequest
} from "./requests";

export class PrayerTimesClient {
  constructor(private readonly http: HttpClient) {}

  dailyByCoordinates(request: DailyPrayerTimesByCoordinatesRequest): Promise<PrayerTimesResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  dailyByAddress(request: DailyPrayerTimesByAddressRequest): Promise<PrayerTimesResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  dailyByCity(request: DailyPrayerTimesByCityRequest): Promise<PrayerTimesResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  nextPrayerByCoordinates(request: NextPrayerByCoordinatesRequest): Promise<NextPrayerResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  nextPrayerByAddress(request: NextPrayerByAddressRequest): Promise<NextPrayerResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByCoordinatesYear(request: HijriCalendarByCoordinatesYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByCoordinatesMonth(request: HijriCalendarByCoordinatesMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByCoordinatesYear(request: GregorianCalendarByCoordinatesYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByCoordinatesMonth(request: GregorianCalendarByCoordinatesMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  calendarByCoordinatesDateRange(request: CalendarByCoordinatesDateRangeRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByAddressYear(request: HijriCalendarByAddressYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByAddressMonth(request: HijriCalendarByAddressMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByAddressYear(request: GregorianCalendarByAddressYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByAddressMonth(request: GregorianCalendarByAddressMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  calendarByAddressDateRange(request: CalendarByAddressDateRangeRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByCityYear(request: HijriCalendarByCityYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hijriCalendarByCityMonth(request: HijriCalendarByCityMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByCityYear(request: GregorianCalendarByCityYearRequest): Promise<PrayerCalendarYearResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gregorianCalendarByCityMonth(request: GregorianCalendarByCityMonthRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  calendarByCityDateRange(request: CalendarByCityDateRangeRequest): Promise<PrayerCalendarMonthResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  methods(): Promise<PrayerMethodsResponse> {
    return this.http.getJson("/methods");
  }
}
