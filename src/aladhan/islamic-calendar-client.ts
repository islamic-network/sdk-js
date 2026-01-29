import type { HttpClient } from "../http/http-client";
import type {
  HijriCalendarListResponse,
  HijriCalendarSingleResponse,
  HijriHolidayListResponse,
  HijriNumericResponse,
  IslamicCalendarMethodsResponse,
  IslamicMonthsResponse,
  SpecialDaysResponse
} from "./types";
import type {
  GToHCalendarRequest,
  GToHRequest,
  HToGCalendarRequest,
  HToGRequest,
  HijriHolidaysRequest,
  IslamicHolidaysByHijriYearRequest,
  IslamicYearFromGregorianForRamadanRequest,
  NextHijriHolidayRequest
} from "./requests";
import type { ContentEncoding } from "./enums";

export class IslamicCalendarClient {
  constructor(private readonly http: HttpClient) {}

  gToHCalendar(request: GToHCalendarRequest): Promise<HijriCalendarListResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hToGCalendar(request: HToGCalendarRequest): Promise<HijriCalendarListResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  gToH(request: GToHRequest): Promise<HijriCalendarSingleResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hToG(request: HToGRequest): Promise<HijriCalendarSingleResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  nextHijriHoliday(request: NextHijriHolidayRequest): Promise<HijriCalendarSingleResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  currentIslamicYear(acceptEncoding?: ContentEncoding | null): Promise<HijriNumericResponse> {
    return this.http.getJson("/currentIslamicYear", {}, this.encodingHeader(acceptEncoding));
  }

  currentIslamicMonth(acceptEncoding?: ContentEncoding | null): Promise<HijriNumericResponse> {
    return this.http.getJson("/currentIslamicMonth", {}, this.encodingHeader(acceptEncoding));
  }

  islamicYearFromGregorianForRamadan(
    request: IslamicYearFromGregorianForRamadanRequest
  ): Promise<HijriNumericResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  hijriHolidays(request: HijriHolidaysRequest): Promise<HijriHolidayListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  specialDays(acceptEncoding?: ContentEncoding | null): Promise<SpecialDaysResponse> {
    return this.http.getJson("/specialDays", {}, this.encodingHeader(acceptEncoding));
  }

  islamicMonths(acceptEncoding?: ContentEncoding | null): Promise<IslamicMonthsResponse> {
    return this.http.getJson("/islamicMonths", {}, this.encodingHeader(acceptEncoding));
  }

  islamicHolidaysByHijriYear(request: IslamicHolidaysByHijriYearRequest): Promise<HijriCalendarListResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  methods(acceptEncoding?: ContentEncoding | null): Promise<IslamicCalendarMethodsResponse> {
    return this.http.getJson("/islamicCalendar/methods", {}, this.encodingHeader(acceptEncoding));
  }

  private encodingHeader(encoding?: ContentEncoding | null): Record<string, string> {
    if (!encoding) {
      return {};
    }

    return { "Accept-Encoding": encoding };
  }
}
