type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
type QueryValue = string | number | boolean;
type QueryParams = Record<string, QueryValue | null | undefined>;
interface ApiError {
    code: number;
    status: string;
    data: string | Record<string, unknown> | null;
}
interface BinaryResponse {
    contentType: string;
    body: Uint8Array;
}

/**
 * Thrown by every SDK call when the upstream API returns a non-2xx response.
 *
 * Catch via `instanceof ApiException` and read the public fields:
 *   • `statusCode`  — the HTTP status (e.g. 404, 429, 500)
 *   • `error.code`  — the upstream API's error code (often mirrors statusCode)
 *   • `error.status` — short human-readable status (e.g. "Not Found")
 *   • `error.data`  — the upstream's payload; usually a string explaining
 *                     what failed, occasionally an object with field-level
 *                     details
 *
 * @example
 *   import { AlQuranClient, ApiException } from "@islamicnetwork/sdk";
 *
 *   const client = AlQuranClient.create();
 *
 *   try {
 *     await client.surah(999); // out-of-range
 *   } catch (e) {
 *     if (e instanceof ApiException) {
 *       if (e.statusCode === 404) {
 *         // surah doesn't exist
 *       } else if (e.statusCode === 429) {
 *         // rate-limited — back off and retry
 *       }
 *       console.error(e.error?.status, e.error?.data);
 *     } else {
 *       throw e;
 *     }
 *   }
 */
declare class ApiException extends Error {
    readonly statusCode: number;
    readonly error: ApiError | null;
    constructor(message: string, statusCode: number, error?: ApiError | null);
    static fromResponse(response: Response): Promise<ApiException>;
}

interface HttpClientConfig {
    baseUrl: string;
    defaultHeaders?: Record<string, string>;
    defaultQuery?: QueryParams;
    timeoutMs?: number;
    userAgent?: string;
    fetch?: FetchLike;
}
declare class HttpClient {
    private static readonly MAX_ATTEMPTS;
    private readonly baseUrl;
    private readonly defaultHeaders;
    private readonly defaultQuery;
    private readonly timeoutMs;
    private readonly userAgent;
    private readonly fetchImpl;
    constructor(config: HttpClientConfig);
    getJson<T>(path: string, query?: QueryParams, headers?: Record<string, string>): Promise<T>;
    getBinary(path: string, query?: QueryParams, headers?: Record<string, string>): Promise<BinaryResponse>;
    private mergeQuery;
    private mergeHeaders;
    private sendWithRetry;
    private delay;
}

interface ClientOptions {
    baseUrl?: string;
    defaultHeaders?: Record<string, string>;
    defaultQuery?: QueryParams;
    timeoutMs?: number;
    userAgent?: string;
    fetch?: FetchLike;
}

interface DateDesignation {
    abbreviated: string;
    expanded: string;
}
interface Month {
    number: number;
    en: string;
    ar?: string | null;
    days?: number | null;
}
interface Weekday {
    en: string;
    ar?: string | null;
}
interface GeoLocation {
    latitude: number;
    longitude: number;
}
interface HijriDate {
    date: string;
    format: string;
    day: string;
    weekday: Weekday;
    month: Month;
    year: string;
    designation: DateDesignation;
    holidays: string[];
    adjustedHolidays: string[];
    method?: string | null;
}
interface GregorianDate {
    date: string;
    format: string;
    day: string;
    weekday: Weekday;
    month: Month;
    year: string;
    designation: DateDesignation;
    lunarSighting?: boolean | null;
}
interface IslamicMonth {
    number: number;
    en: string;
    ar: string;
}
interface HijriCalendarDate {
    hijri: HijriDate;
    gregorian: GregorianDate;
}
interface HijriCalendarListResponse {
    code: number;
    status: string;
    data: HijriCalendarDate[];
}
interface HijriCalendarSingleResponse {
    code: number;
    status: string;
    data: HijriCalendarDate;
}
interface HijriHolidayListResponse {
    code: number;
    status: string;
    data: string[];
}
interface HijriNumericResponse {
    code: number;
    status: string;
    data: number;
}
interface SpecialDay {
    month: number;
    day: number;
    name: string;
}
interface SpecialDaysResponse {
    code: number;
    status: string;
    data: SpecialDay[];
}
interface IslamicCalendarMethod {
    id: string;
    name: string;
    description: string;
    validity: string;
}
interface IslamicCalendarMethodsResponse {
    code: number;
    status: string;
    data: IslamicCalendarMethod[];
}
interface IslamicMonthsResponse {
    code: number;
    status: string;
    data: Record<string, IslamicMonth>;
}
interface AsmaAlHusnaTranslation {
    meaning: string;
}
interface AsmaAlHusnaName {
    name: string;
    transliteration: string;
    number: number;
    en: AsmaAlHusnaTranslation;
}
interface AsmaAlHusnaListResponse {
    code: number;
    status: string;
    data: AsmaAlHusnaName[];
}
interface QiblaDirection {
    latitude: number;
    longitude: number;
    direction: number;
}
interface QiblaDirectionResponse {
    code: number;
    status: string;
    data: QiblaDirection;
}
interface PrayerTimings {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Sunset: string;
    Maghrib: string;
    Isha: string;
    Imsak: string;
    Midnight: string;
    Firstthird: string;
    Lastthird: string;
}
interface PrayerDate {
    readable: string;
    timestamp: string;
    hijri: HijriDate;
    gregorian: GregorianDate;
}
interface PrayerOffset {
    Imsak: number;
    Fajr: number;
    Sunrise: number;
    Dhuhr: number;
    Asr: number;
    Sunset: number;
    Maghrib: number;
    Isha: number;
    Midnight: number;
}
interface PrayerMethod {
    id: number;
    name: string;
    params: Record<string, number | string | boolean | null>;
    location?: GeoLocation | null;
}
interface PrayerMethodDefinition {
    id: number;
    params: Record<string, number | string | boolean | null>;
    name?: string | null;
    location?: GeoLocation | null;
}
interface PrayerMeta {
    latitude: number;
    longitude: number;
    timezone: string;
    method: PrayerMethod;
    latitudeAdjustmentMethod: string;
    midnightMode: string;
    school: string;
    offset: PrayerOffset;
}
interface PrayerTimesData {
    timings: PrayerTimings;
    date: PrayerDate;
    meta: PrayerMeta;
}
interface PrayerTimesResponse {
    code: number;
    status: string;
    data: PrayerTimesData;
}
interface PrayerCalendarEntry {
    timings: PrayerTimings;
    date: PrayerDate;
    meta: PrayerMeta;
}
interface PrayerCalendarMonthResponse {
    code: number;
    status: string;
    data: PrayerCalendarEntry[];
}
interface PrayerCalendarYearResponse {
    code: number;
    status: string;
    data: Record<string, PrayerCalendarEntry[]>;
}
interface NextPrayerData {
    timings: Record<string, string>;
    date: PrayerDate;
    meta: PrayerMeta;
}
interface NextPrayerResponse {
    code: number;
    status: string;
    data: NextPrayerData;
}
interface PrayerMethodsResponse {
    code: number;
    status: string;
    data: Record<string, PrayerMethodDefinition>;
}

type types$3_AsmaAlHusnaListResponse = AsmaAlHusnaListResponse;
type types$3_AsmaAlHusnaName = AsmaAlHusnaName;
type types$3_AsmaAlHusnaTranslation = AsmaAlHusnaTranslation;
type types$3_DateDesignation = DateDesignation;
type types$3_GeoLocation = GeoLocation;
type types$3_GregorianDate = GregorianDate;
type types$3_HijriCalendarDate = HijriCalendarDate;
type types$3_HijriCalendarListResponse = HijriCalendarListResponse;
type types$3_HijriCalendarSingleResponse = HijriCalendarSingleResponse;
type types$3_HijriDate = HijriDate;
type types$3_HijriHolidayListResponse = HijriHolidayListResponse;
type types$3_HijriNumericResponse = HijriNumericResponse;
type types$3_IslamicCalendarMethod = IslamicCalendarMethod;
type types$3_IslamicCalendarMethodsResponse = IslamicCalendarMethodsResponse;
type types$3_IslamicMonth = IslamicMonth;
type types$3_IslamicMonthsResponse = IslamicMonthsResponse;
type types$3_Month = Month;
type types$3_NextPrayerData = NextPrayerData;
type types$3_NextPrayerResponse = NextPrayerResponse;
type types$3_PrayerCalendarEntry = PrayerCalendarEntry;
type types$3_PrayerCalendarMonthResponse = PrayerCalendarMonthResponse;
type types$3_PrayerCalendarYearResponse = PrayerCalendarYearResponse;
type types$3_PrayerDate = PrayerDate;
type types$3_PrayerMeta = PrayerMeta;
type types$3_PrayerMethod = PrayerMethod;
type types$3_PrayerMethodDefinition = PrayerMethodDefinition;
type types$3_PrayerMethodsResponse = PrayerMethodsResponse;
type types$3_PrayerOffset = PrayerOffset;
type types$3_PrayerTimesData = PrayerTimesData;
type types$3_PrayerTimesResponse = PrayerTimesResponse;
type types$3_PrayerTimings = PrayerTimings;
type types$3_QiblaDirection = QiblaDirection;
type types$3_QiblaDirectionResponse = QiblaDirectionResponse;
type types$3_SpecialDay = SpecialDay;
type types$3_SpecialDaysResponse = SpecialDaysResponse;
type types$3_Weekday = Weekday;
declare namespace types$3 {
  export type { types$3_AsmaAlHusnaListResponse as AsmaAlHusnaListResponse, types$3_AsmaAlHusnaName as AsmaAlHusnaName, types$3_AsmaAlHusnaTranslation as AsmaAlHusnaTranslation, types$3_DateDesignation as DateDesignation, types$3_GeoLocation as GeoLocation, types$3_GregorianDate as GregorianDate, types$3_HijriCalendarDate as HijriCalendarDate, types$3_HijriCalendarListResponse as HijriCalendarListResponse, types$3_HijriCalendarSingleResponse as HijriCalendarSingleResponse, types$3_HijriDate as HijriDate, types$3_HijriHolidayListResponse as HijriHolidayListResponse, types$3_HijriNumericResponse as HijriNumericResponse, types$3_IslamicCalendarMethod as IslamicCalendarMethod, types$3_IslamicCalendarMethodsResponse as IslamicCalendarMethodsResponse, types$3_IslamicMonth as IslamicMonth, types$3_IslamicMonthsResponse as IslamicMonthsResponse, types$3_Month as Month, types$3_NextPrayerData as NextPrayerData, types$3_NextPrayerResponse as NextPrayerResponse, types$3_PrayerCalendarEntry as PrayerCalendarEntry, types$3_PrayerCalendarMonthResponse as PrayerCalendarMonthResponse, types$3_PrayerCalendarYearResponse as PrayerCalendarYearResponse, types$3_PrayerDate as PrayerDate, types$3_PrayerMeta as PrayerMeta, types$3_PrayerMethod as PrayerMethod, types$3_PrayerMethodDefinition as PrayerMethodDefinition, types$3_PrayerMethodsResponse as PrayerMethodsResponse, types$3_PrayerOffset as PrayerOffset, types$3_PrayerTimesData as PrayerTimesData, types$3_PrayerTimesResponse as PrayerTimesResponse, types$3_PrayerTimings as PrayerTimings, types$3_QiblaDirection as QiblaDirection, types$3_QiblaDirectionResponse as QiblaDirectionResponse, types$3_SpecialDay as SpecialDay, types$3_SpecialDaysResponse as SpecialDaysResponse, types$3_Weekday as Weekday };
}

declare enum PrayerCalculationMethod {
    JAFARI = 0,
    KARACHI = 1,
    ISNA = 2,
    MWL = 3,
    UMM_AL_QURA = 4,
    EGYPT = 5,
    METHOD_6 = 6,
    TEHRAN = 7,
    GULF = 8,
    KUWAIT = 9,
    QATAR = 10,
    SINGAPORE = 11,
    FRANCE = 12,
    DIYANET = 13,
    RUSSIA = 14,
    MOONSIGHTING = 15,
    DUBAI = 16,
    MALAYSIA = 17,
    TUNISIA = 18,
    ALGERIA = 19,
    INDONESIA = 20,
    MOROCCO = 21,
    LISBON = 22,
    JORDAN = 23,
    CUSTOM = 99
}
declare enum PrayerShafaq {
    GENERAL = "general",
    AHMER = "ahmer",
    ABYAD = "abyad"
}
declare enum PrayerSchool {
    SHAFI = 0,
    HANAFI = 1
}
declare enum PrayerMidnightMode {
    STANDARD = 0,
    JAFARI = 1
}
declare enum LatitudeAdjustmentMethod {
    MIDDLE_OF_THE_NIGHT = 1,
    ONE_SEVENTH = 2,
    ANGLE_BASED = 3
}
declare enum CalendarMethod {
    HJCOSA = "HJCoSA",
    UAQ = "UAQ",
    DIYANET = "DIYANET",
    MATHEMATICAL = "MATHEMATICAL"
}
declare enum ContentEncoding$1 {
    GZIP = "gzip",
    ZSTD = "zstd"
}

type enums$1_CalendarMethod = CalendarMethod;
declare const enums$1_CalendarMethod: typeof CalendarMethod;
type enums$1_LatitudeAdjustmentMethod = LatitudeAdjustmentMethod;
declare const enums$1_LatitudeAdjustmentMethod: typeof LatitudeAdjustmentMethod;
type enums$1_PrayerCalculationMethod = PrayerCalculationMethod;
declare const enums$1_PrayerCalculationMethod: typeof PrayerCalculationMethod;
type enums$1_PrayerMidnightMode = PrayerMidnightMode;
declare const enums$1_PrayerMidnightMode: typeof PrayerMidnightMode;
type enums$1_PrayerSchool = PrayerSchool;
declare const enums$1_PrayerSchool: typeof PrayerSchool;
type enums$1_PrayerShafaq = PrayerShafaq;
declare const enums$1_PrayerShafaq: typeof PrayerShafaq;
declare namespace enums$1 {
  export { enums$1_CalendarMethod as CalendarMethod, ContentEncoding$1 as ContentEncoding, enums$1_LatitudeAdjustmentMethod as LatitudeAdjustmentMethod, enums$1_PrayerCalculationMethod as PrayerCalculationMethod, enums$1_PrayerMidnightMode as PrayerMidnightMode, enums$1_PrayerSchool as PrayerSchool, enums$1_PrayerShafaq as PrayerShafaq };
}

declare class AsmaAlHusnaAllRequest {
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class AsmaAlHusnaByNumberRequest {
    readonly numbers: number[];
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(numbers: number[], acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class PrayerTimesTune {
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
    });
    toString(): string;
}

declare class PrayerTimesOptions {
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
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(params?: {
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
        acceptEncoding?: ContentEncoding$1 | null;
    });
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class CalendarByAddressDateRangeRequest {
    readonly start: string;
    readonly end: string;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(start: string, end: string, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class CalendarByCityDateRangeRequest {
    readonly start: string;
    readonly end: string;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(start: string, end: string, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class CalendarByCoordinatesDateRangeRequest {
    readonly start: string;
    readonly end: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(start: string, end: string, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class CalendarOptions {
    readonly calendarMethod?: CalendarMethod | null;
    readonly adjustment?: number | null;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(params?: {
        calendarMethod?: CalendarMethod | null;
        adjustment?: number | null;
        acceptEncoding?: ContentEncoding$1 | null;
    });
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class DailyPrayerTimesByAddressRequest {
    readonly date: string;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(date: string, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class DailyPrayerTimesByCityRequest {
    readonly date: string;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(date: string, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class DailyPrayerTimesByCoordinatesRequest {
    readonly date: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(date: string, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GToHCalendarRequest {
    readonly month: number;
    readonly year: number;
    readonly options: CalendarOptions;
    constructor(month: number, year: number, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GToHRequest {
    readonly date: string;
    readonly options: CalendarOptions;
    constructor(date: string, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByAddressMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByAddressYearRequest {
    readonly year: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByCityMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByCityYearRequest {
    readonly year: number;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(year: number, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByCoordinatesMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class GregorianCalendarByCoordinatesYearRequest {
    readonly year: number;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(year: number, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByAddressMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByAddressYearRequest {
    readonly year: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByCityMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByCityYearRequest {
    readonly year: number;
    readonly city: string;
    readonly country: string;
    readonly state: string | null;
    readonly options: PrayerTimesOptions;
    constructor(year: number, city: string, country: string, state?: string | null, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByCoordinatesMonthRequest {
    readonly year: number;
    readonly month: number;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(year: number, month: number, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriCalendarByCoordinatesYearRequest {
    readonly year: number;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(year: number, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HijriHolidaysRequest {
    readonly day: number;
    readonly month: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(day: number, month: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class HToGCalendarRequest {
    readonly month: number;
    readonly year: number;
    readonly options: CalendarOptions;
    constructor(month: number, year: number, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HToGRequest {
    readonly date: string;
    readonly options: CalendarOptions;
    constructor(date: string, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class IslamicHolidaysByHijriYearRequest {
    readonly year: number;
    readonly options: CalendarOptions;
    constructor(year: number, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class IslamicYearFromGregorianForRamadanRequest {
    readonly year: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(year: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class NextHijriHolidayRequest {
    readonly options: CalendarOptions;
    constructor(options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class NextPrayerByAddressRequest {
    readonly date: string;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(date: string, address: string, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class NextPrayerByCoordinatesRequest {
    readonly date: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly options: PrayerTimesOptions;
    constructor(date: string, latitude: number, longitude: number, options?: PrayerTimesOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class QiblaCompassRequest {
    readonly latitude: number;
    readonly longitude: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(latitude: number, longitude: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class QiblaDirectionRequest {
    readonly latitude: number;
    readonly longitude: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(latitude: number, longitude: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

type index$3_AsmaAlHusnaAllRequest = AsmaAlHusnaAllRequest;
declare const index$3_AsmaAlHusnaAllRequest: typeof AsmaAlHusnaAllRequest;
type index$3_AsmaAlHusnaByNumberRequest = AsmaAlHusnaByNumberRequest;
declare const index$3_AsmaAlHusnaByNumberRequest: typeof AsmaAlHusnaByNumberRequest;
type index$3_CalendarByAddressDateRangeRequest = CalendarByAddressDateRangeRequest;
declare const index$3_CalendarByAddressDateRangeRequest: typeof CalendarByAddressDateRangeRequest;
type index$3_CalendarByCityDateRangeRequest = CalendarByCityDateRangeRequest;
declare const index$3_CalendarByCityDateRangeRequest: typeof CalendarByCityDateRangeRequest;
type index$3_CalendarByCoordinatesDateRangeRequest = CalendarByCoordinatesDateRangeRequest;
declare const index$3_CalendarByCoordinatesDateRangeRequest: typeof CalendarByCoordinatesDateRangeRequest;
type index$3_CalendarOptions = CalendarOptions;
declare const index$3_CalendarOptions: typeof CalendarOptions;
type index$3_DailyPrayerTimesByAddressRequest = DailyPrayerTimesByAddressRequest;
declare const index$3_DailyPrayerTimesByAddressRequest: typeof DailyPrayerTimesByAddressRequest;
type index$3_DailyPrayerTimesByCityRequest = DailyPrayerTimesByCityRequest;
declare const index$3_DailyPrayerTimesByCityRequest: typeof DailyPrayerTimesByCityRequest;
type index$3_DailyPrayerTimesByCoordinatesRequest = DailyPrayerTimesByCoordinatesRequest;
declare const index$3_DailyPrayerTimesByCoordinatesRequest: typeof DailyPrayerTimesByCoordinatesRequest;
type index$3_GToHCalendarRequest = GToHCalendarRequest;
declare const index$3_GToHCalendarRequest: typeof GToHCalendarRequest;
type index$3_GToHRequest = GToHRequest;
declare const index$3_GToHRequest: typeof GToHRequest;
type index$3_GregorianCalendarByAddressMonthRequest = GregorianCalendarByAddressMonthRequest;
declare const index$3_GregorianCalendarByAddressMonthRequest: typeof GregorianCalendarByAddressMonthRequest;
type index$3_GregorianCalendarByAddressYearRequest = GregorianCalendarByAddressYearRequest;
declare const index$3_GregorianCalendarByAddressYearRequest: typeof GregorianCalendarByAddressYearRequest;
type index$3_GregorianCalendarByCityMonthRequest = GregorianCalendarByCityMonthRequest;
declare const index$3_GregorianCalendarByCityMonthRequest: typeof GregorianCalendarByCityMonthRequest;
type index$3_GregorianCalendarByCityYearRequest = GregorianCalendarByCityYearRequest;
declare const index$3_GregorianCalendarByCityYearRequest: typeof GregorianCalendarByCityYearRequest;
type index$3_GregorianCalendarByCoordinatesMonthRequest = GregorianCalendarByCoordinatesMonthRequest;
declare const index$3_GregorianCalendarByCoordinatesMonthRequest: typeof GregorianCalendarByCoordinatesMonthRequest;
type index$3_GregorianCalendarByCoordinatesYearRequest = GregorianCalendarByCoordinatesYearRequest;
declare const index$3_GregorianCalendarByCoordinatesYearRequest: typeof GregorianCalendarByCoordinatesYearRequest;
type index$3_HToGCalendarRequest = HToGCalendarRequest;
declare const index$3_HToGCalendarRequest: typeof HToGCalendarRequest;
type index$3_HToGRequest = HToGRequest;
declare const index$3_HToGRequest: typeof HToGRequest;
type index$3_HijriCalendarByAddressMonthRequest = HijriCalendarByAddressMonthRequest;
declare const index$3_HijriCalendarByAddressMonthRequest: typeof HijriCalendarByAddressMonthRequest;
type index$3_HijriCalendarByAddressYearRequest = HijriCalendarByAddressYearRequest;
declare const index$3_HijriCalendarByAddressYearRequest: typeof HijriCalendarByAddressYearRequest;
type index$3_HijriCalendarByCityMonthRequest = HijriCalendarByCityMonthRequest;
declare const index$3_HijriCalendarByCityMonthRequest: typeof HijriCalendarByCityMonthRequest;
type index$3_HijriCalendarByCityYearRequest = HijriCalendarByCityYearRequest;
declare const index$3_HijriCalendarByCityYearRequest: typeof HijriCalendarByCityYearRequest;
type index$3_HijriCalendarByCoordinatesMonthRequest = HijriCalendarByCoordinatesMonthRequest;
declare const index$3_HijriCalendarByCoordinatesMonthRequest: typeof HijriCalendarByCoordinatesMonthRequest;
type index$3_HijriCalendarByCoordinatesYearRequest = HijriCalendarByCoordinatesYearRequest;
declare const index$3_HijriCalendarByCoordinatesYearRequest: typeof HijriCalendarByCoordinatesYearRequest;
type index$3_HijriHolidaysRequest = HijriHolidaysRequest;
declare const index$3_HijriHolidaysRequest: typeof HijriHolidaysRequest;
type index$3_IslamicHolidaysByHijriYearRequest = IslamicHolidaysByHijriYearRequest;
declare const index$3_IslamicHolidaysByHijriYearRequest: typeof IslamicHolidaysByHijriYearRequest;
type index$3_IslamicYearFromGregorianForRamadanRequest = IslamicYearFromGregorianForRamadanRequest;
declare const index$3_IslamicYearFromGregorianForRamadanRequest: typeof IslamicYearFromGregorianForRamadanRequest;
type index$3_NextHijriHolidayRequest = NextHijriHolidayRequest;
declare const index$3_NextHijriHolidayRequest: typeof NextHijriHolidayRequest;
type index$3_NextPrayerByAddressRequest = NextPrayerByAddressRequest;
declare const index$3_NextPrayerByAddressRequest: typeof NextPrayerByAddressRequest;
type index$3_NextPrayerByCoordinatesRequest = NextPrayerByCoordinatesRequest;
declare const index$3_NextPrayerByCoordinatesRequest: typeof NextPrayerByCoordinatesRequest;
type index$3_PrayerTimesOptions = PrayerTimesOptions;
declare const index$3_PrayerTimesOptions: typeof PrayerTimesOptions;
type index$3_PrayerTimesTune = PrayerTimesTune;
declare const index$3_PrayerTimesTune: typeof PrayerTimesTune;
type index$3_QiblaCompassRequest = QiblaCompassRequest;
declare const index$3_QiblaCompassRequest: typeof QiblaCompassRequest;
type index$3_QiblaDirectionRequest = QiblaDirectionRequest;
declare const index$3_QiblaDirectionRequest: typeof QiblaDirectionRequest;
declare namespace index$3 {
  export { index$3_AsmaAlHusnaAllRequest as AsmaAlHusnaAllRequest, index$3_AsmaAlHusnaByNumberRequest as AsmaAlHusnaByNumberRequest, index$3_CalendarByAddressDateRangeRequest as CalendarByAddressDateRangeRequest, index$3_CalendarByCityDateRangeRequest as CalendarByCityDateRangeRequest, index$3_CalendarByCoordinatesDateRangeRequest as CalendarByCoordinatesDateRangeRequest, index$3_CalendarOptions as CalendarOptions, index$3_DailyPrayerTimesByAddressRequest as DailyPrayerTimesByAddressRequest, index$3_DailyPrayerTimesByCityRequest as DailyPrayerTimesByCityRequest, index$3_DailyPrayerTimesByCoordinatesRequest as DailyPrayerTimesByCoordinatesRequest, index$3_GToHCalendarRequest as GToHCalendarRequest, index$3_GToHRequest as GToHRequest, index$3_GregorianCalendarByAddressMonthRequest as GregorianCalendarByAddressMonthRequest, index$3_GregorianCalendarByAddressYearRequest as GregorianCalendarByAddressYearRequest, index$3_GregorianCalendarByCityMonthRequest as GregorianCalendarByCityMonthRequest, index$3_GregorianCalendarByCityYearRequest as GregorianCalendarByCityYearRequest, index$3_GregorianCalendarByCoordinatesMonthRequest as GregorianCalendarByCoordinatesMonthRequest, index$3_GregorianCalendarByCoordinatesYearRequest as GregorianCalendarByCoordinatesYearRequest, index$3_HToGCalendarRequest as HToGCalendarRequest, index$3_HToGRequest as HToGRequest, index$3_HijriCalendarByAddressMonthRequest as HijriCalendarByAddressMonthRequest, index$3_HijriCalendarByAddressYearRequest as HijriCalendarByAddressYearRequest, index$3_HijriCalendarByCityMonthRequest as HijriCalendarByCityMonthRequest, index$3_HijriCalendarByCityYearRequest as HijriCalendarByCityYearRequest, index$3_HijriCalendarByCoordinatesMonthRequest as HijriCalendarByCoordinatesMonthRequest, index$3_HijriCalendarByCoordinatesYearRequest as HijriCalendarByCoordinatesYearRequest, index$3_HijriHolidaysRequest as HijriHolidaysRequest, index$3_IslamicHolidaysByHijriYearRequest as IslamicHolidaysByHijriYearRequest, index$3_IslamicYearFromGregorianForRamadanRequest as IslamicYearFromGregorianForRamadanRequest, index$3_NextHijriHolidayRequest as NextHijriHolidayRequest, index$3_NextPrayerByAddressRequest as NextPrayerByAddressRequest, index$3_NextPrayerByCoordinatesRequest as NextPrayerByCoordinatesRequest, index$3_PrayerTimesOptions as PrayerTimesOptions, index$3_PrayerTimesTune as PrayerTimesTune, index$3_QiblaCompassRequest as QiblaCompassRequest, index$3_QiblaDirectionRequest as QiblaDirectionRequest };
}

declare class AsmaAlHusnaClient {
    private readonly http;
    constructor(http: HttpClient);
    all(request: AsmaAlHusnaAllRequest): Promise<AsmaAlHusnaListResponse>;
    byNumber(request: AsmaAlHusnaByNumberRequest): Promise<AsmaAlHusnaListResponse>;
}

declare class IslamicCalendarClient {
    private readonly http;
    constructor(http: HttpClient);
    gToHCalendar(request: GToHCalendarRequest): Promise<HijriCalendarListResponse>;
    hToGCalendar(request: HToGCalendarRequest): Promise<HijriCalendarListResponse>;
    gToH(request: GToHRequest): Promise<HijriCalendarSingleResponse>;
    hToG(request: HToGRequest): Promise<HijriCalendarSingleResponse>;
    nextHijriHoliday(request: NextHijriHolidayRequest): Promise<HijriCalendarSingleResponse>;
    currentIslamicYear(acceptEncoding?: ContentEncoding$1 | null): Promise<HijriNumericResponse>;
    currentIslamicMonth(acceptEncoding?: ContentEncoding$1 | null): Promise<HijriNumericResponse>;
    islamicYearFromGregorianForRamadan(request: IslamicYearFromGregorianForRamadanRequest): Promise<HijriNumericResponse>;
    hijriHolidays(request: HijriHolidaysRequest): Promise<HijriHolidayListResponse>;
    specialDays(acceptEncoding?: ContentEncoding$1 | null): Promise<SpecialDaysResponse>;
    islamicMonths(acceptEncoding?: ContentEncoding$1 | null): Promise<IslamicMonthsResponse>;
    islamicHolidaysByHijriYear(request: IslamicHolidaysByHijriYearRequest): Promise<HijriCalendarListResponse>;
    methods(acceptEncoding?: ContentEncoding$1 | null): Promise<IslamicCalendarMethodsResponse>;
    private encodingHeader;
}

declare class PrayerTimesClient {
    private readonly http;
    constructor(http: HttpClient);
    dailyByCoordinates(request: DailyPrayerTimesByCoordinatesRequest): Promise<PrayerTimesResponse>;
    dailyByAddress(request: DailyPrayerTimesByAddressRequest): Promise<PrayerTimesResponse>;
    dailyByCity(request: DailyPrayerTimesByCityRequest): Promise<PrayerTimesResponse>;
    nextPrayerByCoordinates(request: NextPrayerByCoordinatesRequest): Promise<NextPrayerResponse>;
    nextPrayerByAddress(request: NextPrayerByAddressRequest): Promise<NextPrayerResponse>;
    hijriCalendarByCoordinatesYear(request: HijriCalendarByCoordinatesYearRequest): Promise<PrayerCalendarYearResponse>;
    hijriCalendarByCoordinatesMonth(request: HijriCalendarByCoordinatesMonthRequest): Promise<PrayerCalendarMonthResponse>;
    gregorianCalendarByCoordinatesYear(request: GregorianCalendarByCoordinatesYearRequest): Promise<PrayerCalendarYearResponse>;
    gregorianCalendarByCoordinatesMonth(request: GregorianCalendarByCoordinatesMonthRequest): Promise<PrayerCalendarMonthResponse>;
    calendarByCoordinatesDateRange(request: CalendarByCoordinatesDateRangeRequest): Promise<PrayerCalendarMonthResponse>;
    hijriCalendarByAddressYear(request: HijriCalendarByAddressYearRequest): Promise<PrayerCalendarYearResponse>;
    hijriCalendarByAddressMonth(request: HijriCalendarByAddressMonthRequest): Promise<PrayerCalendarMonthResponse>;
    gregorianCalendarByAddressYear(request: GregorianCalendarByAddressYearRequest): Promise<PrayerCalendarYearResponse>;
    gregorianCalendarByAddressMonth(request: GregorianCalendarByAddressMonthRequest): Promise<PrayerCalendarMonthResponse>;
    calendarByAddressDateRange(request: CalendarByAddressDateRangeRequest): Promise<PrayerCalendarMonthResponse>;
    hijriCalendarByCityYear(request: HijriCalendarByCityYearRequest): Promise<PrayerCalendarYearResponse>;
    hijriCalendarByCityMonth(request: HijriCalendarByCityMonthRequest): Promise<PrayerCalendarMonthResponse>;
    gregorianCalendarByCityYear(request: GregorianCalendarByCityYearRequest): Promise<PrayerCalendarYearResponse>;
    gregorianCalendarByCityMonth(request: GregorianCalendarByCityMonthRequest): Promise<PrayerCalendarMonthResponse>;
    calendarByCityDateRange(request: CalendarByCityDateRangeRequest): Promise<PrayerCalendarMonthResponse>;
    methods(): Promise<PrayerMethodsResponse>;
}

declare class QiblaClient {
    private readonly http;
    constructor(http: HttpClient);
    direction(request: QiblaDirectionRequest): Promise<QiblaDirectionResponse>;
    compass(request: QiblaCompassRequest): Promise<BinaryResponse>;
}

declare class AlAdhanClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://api.aladhan.com/v1";
    private readonly prayerTimesClient;
    private readonly islamicCalendarClient;
    private readonly qiblaClient;
    private readonly asmaAlHusnaClient;
    constructor(http: HttpClient);
    static create(options?: ClientOptions): AlAdhanClient;
    /**
     * Async equivalent of {@link AlAdhanClient.create}. Today this just
     * resolves to the synchronous result; the async signature reserves
     * the slot for future capability-probe work so callers in async
     * scope don't have to mix sync + async factories.
     */
    static createAsync(options?: ClientOptions): Promise<AlAdhanClient>;
    prayerTimes(): PrayerTimesClient;
    islamicCalendar(): IslamicCalendarClient;
    qibla(): QiblaClient;
    asmaAlHusna(): AsmaAlHusnaClient;
}

interface Edition {
    identifier: string;
    language: string;
    name: string;
    englishName: string;
    format?: string | null;
    type: string;
    direction?: string | null;
}
interface SurahReference {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation?: string | null;
    revelationType?: string | null;
    numberOfAyahs?: number | null;
}
interface SajdaInfo {
    id: number;
    recommended: boolean;
    obligatory: boolean;
}
interface Ayah {
    number: number;
    text: string;
    numberInSurah: number;
    juz: number;
    manzil: number;
    page: number;
    ruku: number;
    hizbQuarter: number;
    sajda: boolean | SajdaInfo;
    surah?: SurahReference | null;
    edition?: Edition | null;
    audio?: string | null;
    audioSecondary: string[];
}
interface AyahResponse {
    code: number;
    status: string;
    data: Ayah;
}
interface AyahListResponse {
    code: number;
    status: string;
    data: Ayah[];
}
interface EditionListResponse {
    code: number;
    status: string;
    data: Edition[];
}
interface StringListResponse {
    code: number;
    status: string;
    data: string[];
}
interface QuranSurah {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation?: string | null;
    revelationType?: string | null;
    numberOfAyahs?: number | null;
    ayahs: Ayah[];
    preBismillah?: Ayah | null;
}
interface Quran {
    surahs: QuranSurah[];
    edition: Edition;
}
interface QuranResponse {
    code: number;
    status: string;
    data: Quran;
}
interface QuranSegment {
    number: number;
    ayahs: Ayah[];
    surahs: Record<string, SurahReference>;
    edition?: Edition | null;
}
interface QuranSegmentResponse {
    code: number;
    status: string;
    data: QuranSegment;
}
interface MetaCount {
    count: number;
}
interface MetaReference {
    surah: number;
    ayah: number;
}
interface MetaSajdaReference {
    surah: number;
    ayah: number;
    recommended: boolean;
    obligatory: boolean;
}
interface MetaSurahReference {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
}
interface MetaSection {
    count: number;
    references: MetaReference[];
}
interface MetaSajdaSection {
    count: number;
    references: MetaSajdaReference[];
}
interface MetaSurahSection {
    count: number;
    references: MetaSurahReference[];
}
interface MetaData {
    ayahs: MetaCount;
    surahs: MetaSurahSection;
    sajdas: MetaSajdaSection;
    rukus: MetaSection;
    pages: MetaSection;
    manzils: MetaSection;
    hizbQuarters: MetaSection;
    juzs: MetaSection;
}
interface MetaResponse {
    code: number;
    status: string;
    data: MetaData;
}
interface SajdaAyah {
    number: number;
    text: string;
    surah: SurahReference;
    numberInSurah: number;
    juz: number;
    manzil: number;
    page: number;
    ruku: number;
    hizbQuarter: number;
    sajda: SajdaInfo;
}
interface SajdaData {
    ayahs: SajdaAyah[];
    edition: Edition;
}
interface SajdaResponse {
    code: number;
    status: string;
    data: SajdaData;
}
interface SearchEdition {
    identifier: string;
    language: string;
    name: string;
    englishName: string;
    type: string;
}
interface SearchMatch {
    number: number;
    text: string;
    edition: SearchEdition;
    surah: SurahReference;
    numberInSurah: number;
    juz?: number | null;
    manzil?: number | null;
    page?: number | null;
    ruku?: number | null;
    hizbQuarter?: number | null;
    sajda: boolean | SajdaInfo;
}
interface SearchResult {
    count: number;
    matches: SearchMatch[];
}
interface SearchResponse {
    code: number;
    status: string;
    data: SearchResult;
}
interface Surah {
    number: number;
    name: string;
    englishName: string;
    edition: Edition;
    englishNameTranslation?: string | null;
    revelationType?: string | null;
    numberOfAyahs?: number | null;
    ayahs: Ayah[];
    preBismillah?: Ayah | null;
}
interface SurahResponse {
    code: number;
    status: string;
    data: Surah;
}
interface SurahListResponse {
    code: number;
    status: string;
    data: SurahReference[];
}
interface SurahEditionsResponse {
    code: number;
    status: string;
    data: Surah[];
}
type AyahWithEdition = Omit<Ayah, "edition"> & {
    edition: Edition;
};
interface AyahWithEditionResponse {
    code: number;
    status: string;
    data: AyahWithEdition;
}
interface AyahWithEditionListResponse {
    code: number;
    status: string;
    data: AyahWithEdition[];
}
type SurahWithEdition = Surah;
type QuranSegmentWithEdition = Omit<QuranSegment, "edition" | "ayahs"> & {
    edition: Edition;
    ayahs: AyahWithEdition[];
};
interface QuranSegmentWithEditionResponse {
    code: number;
    status: string;
    data: QuranSegmentWithEdition;
}
type HighlightRange = readonly [start: number, end: number];
interface EnrichedSearchMatch extends SearchMatch {
    /** The matching ayah in `quran-uthmani`. Populated when
     *  `SearchOptions.includeArabic` is true (default). */
    arabic?: string;
    /** Character offsets [start, end) of the query inside `text`. */
    highlights: HighlightRange[];
}
interface EnrichedSearchResult {
    count: number;
    matches: EnrichedSearchMatch[];
}
interface EnrichedSearchResponse {
    code: number;
    status: string;
    data: EnrichedSearchResult;
}
interface SearchOptions {
    /** Fetch the Arabic counterpart for each match (default: true).
     *  Capped at the first 50 matches to bound API quota usage. */
    includeArabic?: boolean;
    /** Compute character-offset highlights for the search query inside
     *  each match's `text` (default: true). */
    computeHighlights?: boolean;
    /** When `includeArabic` is on, cap the number of Arabic fetches.
     *  Defaults to 50; lower it to be more conservative on quota. */
    arabicFetchLimit?: number;
}
interface SurahReferenceWithMeta extends SurahReference {
    /** 1-based page number in the 604-page muṣḥaf where this sūrah begins. */
    firstPage: number;
    /** Global ayah number (1–6236) of the first ayah of this sūrah. */
    firstAyahGlobalNumber: number;
}
interface SurahListWithMetaResponse {
    code: number;
    status: string;
    data: SurahReferenceWithMeta[];
}

type types$2_Ayah = Ayah;
type types$2_AyahListResponse = AyahListResponse;
type types$2_AyahResponse = AyahResponse;
type types$2_AyahWithEdition = AyahWithEdition;
type types$2_AyahWithEditionListResponse = AyahWithEditionListResponse;
type types$2_AyahWithEditionResponse = AyahWithEditionResponse;
type types$2_Edition = Edition;
type types$2_EditionListResponse = EditionListResponse;
type types$2_EnrichedSearchMatch = EnrichedSearchMatch;
type types$2_EnrichedSearchResponse = EnrichedSearchResponse;
type types$2_EnrichedSearchResult = EnrichedSearchResult;
type types$2_HighlightRange = HighlightRange;
type types$2_MetaCount = MetaCount;
type types$2_MetaData = MetaData;
type types$2_MetaReference = MetaReference;
type types$2_MetaResponse = MetaResponse;
type types$2_MetaSajdaReference = MetaSajdaReference;
type types$2_MetaSajdaSection = MetaSajdaSection;
type types$2_MetaSection = MetaSection;
type types$2_MetaSurahReference = MetaSurahReference;
type types$2_MetaSurahSection = MetaSurahSection;
type types$2_Quran = Quran;
type types$2_QuranResponse = QuranResponse;
type types$2_QuranSegment = QuranSegment;
type types$2_QuranSegmentResponse = QuranSegmentResponse;
type types$2_QuranSegmentWithEdition = QuranSegmentWithEdition;
type types$2_QuranSegmentWithEditionResponse = QuranSegmentWithEditionResponse;
type types$2_QuranSurah = QuranSurah;
type types$2_SajdaAyah = SajdaAyah;
type types$2_SajdaData = SajdaData;
type types$2_SajdaInfo = SajdaInfo;
type types$2_SajdaResponse = SajdaResponse;
type types$2_SearchEdition = SearchEdition;
type types$2_SearchMatch = SearchMatch;
type types$2_SearchOptions = SearchOptions;
type types$2_SearchResponse = SearchResponse;
type types$2_SearchResult = SearchResult;
type types$2_StringListResponse = StringListResponse;
type types$2_Surah = Surah;
type types$2_SurahEditionsResponse = SurahEditionsResponse;
type types$2_SurahListResponse = SurahListResponse;
type types$2_SurahListWithMetaResponse = SurahListWithMetaResponse;
type types$2_SurahReference = SurahReference;
type types$2_SurahReferenceWithMeta = SurahReferenceWithMeta;
type types$2_SurahResponse = SurahResponse;
type types$2_SurahWithEdition = SurahWithEdition;
declare namespace types$2 {
  export type { types$2_Ayah as Ayah, types$2_AyahListResponse as AyahListResponse, types$2_AyahResponse as AyahResponse, types$2_AyahWithEdition as AyahWithEdition, types$2_AyahWithEditionListResponse as AyahWithEditionListResponse, types$2_AyahWithEditionResponse as AyahWithEditionResponse, types$2_Edition as Edition, types$2_EditionListResponse as EditionListResponse, types$2_EnrichedSearchMatch as EnrichedSearchMatch, types$2_EnrichedSearchResponse as EnrichedSearchResponse, types$2_EnrichedSearchResult as EnrichedSearchResult, types$2_HighlightRange as HighlightRange, types$2_MetaCount as MetaCount, types$2_MetaData as MetaData, types$2_MetaReference as MetaReference, types$2_MetaResponse as MetaResponse, types$2_MetaSajdaReference as MetaSajdaReference, types$2_MetaSajdaSection as MetaSajdaSection, types$2_MetaSection as MetaSection, types$2_MetaSurahReference as MetaSurahReference, types$2_MetaSurahSection as MetaSurahSection, types$2_Quran as Quran, types$2_QuranResponse as QuranResponse, types$2_QuranSegment as QuranSegment, types$2_QuranSegmentResponse as QuranSegmentResponse, types$2_QuranSegmentWithEdition as QuranSegmentWithEdition, types$2_QuranSegmentWithEditionResponse as QuranSegmentWithEditionResponse, types$2_QuranSurah as QuranSurah, types$2_SajdaAyah as SajdaAyah, types$2_SajdaData as SajdaData, types$2_SajdaInfo as SajdaInfo, types$2_SajdaResponse as SajdaResponse, types$2_SearchEdition as SearchEdition, types$2_SearchMatch as SearchMatch, types$2_SearchOptions as SearchOptions, types$2_SearchResponse as SearchResponse, types$2_SearchResult as SearchResult, types$2_StringListResponse as StringListResponse, types$2_Surah as Surah, types$2_SurahEditionsResponse as SurahEditionsResponse, types$2_SurahListResponse as SurahListResponse, types$2_SurahListWithMetaResponse as SurahListWithMetaResponse, types$2_SurahReference as SurahReference, types$2_SurahReferenceWithMeta as SurahReferenceWithMeta, types$2_SurahResponse as SurahResponse, types$2_SurahWithEdition as SurahWithEdition };
}

declare enum ContentEncoding {
    GZIP = "gzip",
    ZSTD = "zstd"
}

type enums_ContentEncoding = ContentEncoding;
declare const enums_ContentEncoding: typeof ContentEncoding;
declare namespace enums {
  export { enums_ContentEncoding as ContentEncoding };
}

declare class AyahByNumberEditionRequest {
    readonly number: number | string;
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    /**
     * @param number  Global ayah number (1–6236) OR a sūrah-ayah reference
     *                such as `"2:255"`. Both forms are accepted by the
     *                upstream endpoint.
     * @param edition Edition identifier, e.g. `"quran-uthmani"` or `"en.sahih"`.
     */
    constructor(number: number | string, edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class AyahByNumberEditionsRequest {
    readonly number: number | string;
    readonly editions: string[];
    readonly acceptEncoding?: ContentEncoding | null;
    /**
     * @param number   Global ayah number (1–6236) OR a sūrah-ayah reference
     *                 such as `"2:255"`. Both forms are accepted upstream.
     * @param editions Edition identifiers; at least one is required.
     */
    constructor(number: number | string, editions: string[], acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class AyahByNumberRequest {
    readonly number: number | string;
    readonly acceptEncoding?: ContentEncoding | null;
    /**
     * @param number Either a global ayah number (1–6236) or a sūrah-ayah
     *               reference such as `"2:255"`. Both forms are accepted by
     *               the upstream endpoint.
     */
    constructor(number: number | string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionFormatRequest {
    readonly format: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(format: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionFormatsRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionLanguageRequest {
    readonly language: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(language: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionLanguagesRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionListRequest {
    readonly type: string | null;
    readonly format: string | null;
    readonly language: string | null;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(type?: string | null, format?: string | null, language?: string | null, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class EditionTypeRequest {
    readonly type: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(type: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class EditionTypesRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SectionOptions {
    readonly offset?: number | null;
    readonly limit?: number | null;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(params?: {
        offset?: number | null;
        limit?: number | null;
        acceptEncoding?: ContentEncoding | null;
    });
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HizbQuarterByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class HizbQuarterRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class JuzByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class JuzRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class ManzilByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class ManzilRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class MetaRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class PageByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class PageRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class QuranByEditionRequest {
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class QuranRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class RandomAyahByEditionRequest {
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class RandomAyahByEditionsRequest {
    readonly editions: string[];
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(editions: string[], acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class RandomAyahRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class RukuByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class RukuRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class SajdaByEditionRequest {
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SajdaRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SearchRequest$1 {
    readonly query: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(query: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SearchSurahLanguageRequest {
    readonly query: string;
    readonly surahNumber: number;
    readonly language: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(query: string, surahNumber: number, language: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SearchSurahRequest {
    readonly query: string;
    readonly surahNumber: number;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(query: string, surahNumber: number, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SurahByEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly options: SectionOptions;
    constructor(number: number, edition: string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class SurahByEditionsRequest {
    readonly number: number;
    readonly options: SectionOptions;
    readonly editions: string[];
    constructor(number: number, editions: string[] | string, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

declare class SurahListRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}

declare class SurahRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

type index$2_AyahByNumberEditionRequest = AyahByNumberEditionRequest;
declare const index$2_AyahByNumberEditionRequest: typeof AyahByNumberEditionRequest;
type index$2_AyahByNumberEditionsRequest = AyahByNumberEditionsRequest;
declare const index$2_AyahByNumberEditionsRequest: typeof AyahByNumberEditionsRequest;
type index$2_AyahByNumberRequest = AyahByNumberRequest;
declare const index$2_AyahByNumberRequest: typeof AyahByNumberRequest;
type index$2_EditionFormatRequest = EditionFormatRequest;
declare const index$2_EditionFormatRequest: typeof EditionFormatRequest;
type index$2_EditionFormatsRequest = EditionFormatsRequest;
declare const index$2_EditionFormatsRequest: typeof EditionFormatsRequest;
type index$2_EditionLanguageRequest = EditionLanguageRequest;
declare const index$2_EditionLanguageRequest: typeof EditionLanguageRequest;
type index$2_EditionLanguagesRequest = EditionLanguagesRequest;
declare const index$2_EditionLanguagesRequest: typeof EditionLanguagesRequest;
type index$2_EditionListRequest = EditionListRequest;
declare const index$2_EditionListRequest: typeof EditionListRequest;
type index$2_EditionTypeRequest = EditionTypeRequest;
declare const index$2_EditionTypeRequest: typeof EditionTypeRequest;
type index$2_EditionTypesRequest = EditionTypesRequest;
declare const index$2_EditionTypesRequest: typeof EditionTypesRequest;
type index$2_HizbQuarterByEditionRequest = HizbQuarterByEditionRequest;
declare const index$2_HizbQuarterByEditionRequest: typeof HizbQuarterByEditionRequest;
type index$2_HizbQuarterRequest = HizbQuarterRequest;
declare const index$2_HizbQuarterRequest: typeof HizbQuarterRequest;
type index$2_JuzByEditionRequest = JuzByEditionRequest;
declare const index$2_JuzByEditionRequest: typeof JuzByEditionRequest;
type index$2_JuzRequest = JuzRequest;
declare const index$2_JuzRequest: typeof JuzRequest;
type index$2_ManzilByEditionRequest = ManzilByEditionRequest;
declare const index$2_ManzilByEditionRequest: typeof ManzilByEditionRequest;
type index$2_ManzilRequest = ManzilRequest;
declare const index$2_ManzilRequest: typeof ManzilRequest;
type index$2_MetaRequest = MetaRequest;
declare const index$2_MetaRequest: typeof MetaRequest;
type index$2_PageByEditionRequest = PageByEditionRequest;
declare const index$2_PageByEditionRequest: typeof PageByEditionRequest;
type index$2_PageRequest = PageRequest;
declare const index$2_PageRequest: typeof PageRequest;
type index$2_QuranByEditionRequest = QuranByEditionRequest;
declare const index$2_QuranByEditionRequest: typeof QuranByEditionRequest;
type index$2_QuranRequest = QuranRequest;
declare const index$2_QuranRequest: typeof QuranRequest;
type index$2_RandomAyahByEditionRequest = RandomAyahByEditionRequest;
declare const index$2_RandomAyahByEditionRequest: typeof RandomAyahByEditionRequest;
type index$2_RandomAyahByEditionsRequest = RandomAyahByEditionsRequest;
declare const index$2_RandomAyahByEditionsRequest: typeof RandomAyahByEditionsRequest;
type index$2_RandomAyahRequest = RandomAyahRequest;
declare const index$2_RandomAyahRequest: typeof RandomAyahRequest;
type index$2_RukuByEditionRequest = RukuByEditionRequest;
declare const index$2_RukuByEditionRequest: typeof RukuByEditionRequest;
type index$2_RukuRequest = RukuRequest;
declare const index$2_RukuRequest: typeof RukuRequest;
type index$2_SajdaByEditionRequest = SajdaByEditionRequest;
declare const index$2_SajdaByEditionRequest: typeof SajdaByEditionRequest;
type index$2_SajdaRequest = SajdaRequest;
declare const index$2_SajdaRequest: typeof SajdaRequest;
type index$2_SearchSurahLanguageRequest = SearchSurahLanguageRequest;
declare const index$2_SearchSurahLanguageRequest: typeof SearchSurahLanguageRequest;
type index$2_SearchSurahRequest = SearchSurahRequest;
declare const index$2_SearchSurahRequest: typeof SearchSurahRequest;
type index$2_SectionOptions = SectionOptions;
declare const index$2_SectionOptions: typeof SectionOptions;
type index$2_SurahByEditionRequest = SurahByEditionRequest;
declare const index$2_SurahByEditionRequest: typeof SurahByEditionRequest;
type index$2_SurahByEditionsRequest = SurahByEditionsRequest;
declare const index$2_SurahByEditionsRequest: typeof SurahByEditionsRequest;
type index$2_SurahListRequest = SurahListRequest;
declare const index$2_SurahListRequest: typeof SurahListRequest;
type index$2_SurahRequest = SurahRequest;
declare const index$2_SurahRequest: typeof SurahRequest;
declare namespace index$2 {
  export { index$2_AyahByNumberEditionRequest as AyahByNumberEditionRequest, index$2_AyahByNumberEditionsRequest as AyahByNumberEditionsRequest, index$2_AyahByNumberRequest as AyahByNumberRequest, index$2_EditionFormatRequest as EditionFormatRequest, index$2_EditionFormatsRequest as EditionFormatsRequest, index$2_EditionLanguageRequest as EditionLanguageRequest, index$2_EditionLanguagesRequest as EditionLanguagesRequest, index$2_EditionListRequest as EditionListRequest, index$2_EditionTypeRequest as EditionTypeRequest, index$2_EditionTypesRequest as EditionTypesRequest, index$2_HizbQuarterByEditionRequest as HizbQuarterByEditionRequest, index$2_HizbQuarterRequest as HizbQuarterRequest, index$2_JuzByEditionRequest as JuzByEditionRequest, index$2_JuzRequest as JuzRequest, index$2_ManzilByEditionRequest as ManzilByEditionRequest, index$2_ManzilRequest as ManzilRequest, index$2_MetaRequest as MetaRequest, index$2_PageByEditionRequest as PageByEditionRequest, index$2_PageRequest as PageRequest, index$2_QuranByEditionRequest as QuranByEditionRequest, index$2_QuranRequest as QuranRequest, index$2_RandomAyahByEditionRequest as RandomAyahByEditionRequest, index$2_RandomAyahByEditionsRequest as RandomAyahByEditionsRequest, index$2_RandomAyahRequest as RandomAyahRequest, index$2_RukuByEditionRequest as RukuByEditionRequest, index$2_RukuRequest as RukuRequest, index$2_SajdaByEditionRequest as SajdaByEditionRequest, index$2_SajdaRequest as SajdaRequest, SearchRequest$1 as SearchRequest, index$2_SearchSurahLanguageRequest as SearchSurahLanguageRequest, index$2_SearchSurahRequest as SearchSurahRequest, index$2_SectionOptions as SectionOptions, index$2_SurahByEditionRequest as SurahByEditionRequest, index$2_SurahByEditionsRequest as SurahByEditionsRequest, index$2_SurahListRequest as SurahListRequest, index$2_SurahRequest as SurahRequest };
}

type Encoding = ContentEncoding | null;
/**
 * Client for the public Al Quran Cloud REST API (https://api.alquran.cloud/v1).
 *
 * Two equivalent call styles are supported on every method:
 *
 *   // Bare arguments — concise, recommended for app code.
 *   await client.surahByEditions(2, ["quran-uthmani", "en.sahih"]);
 *
 *   // Request class — explicit, useful when you need to customise
 *   // SectionOptions or pre-build a request elsewhere.
 *   await client.surahByEditions(
 *     new AlQuranRequests.SurahByEditionsRequest(2, ["quran-uthmani", "en.sahih"]),
 *   );
 *
 * Errors come back as `ApiException` — see its class JSDoc for the catch
 * pattern.
 */
declare class AlQuranClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://api.alquran.cloud/v1";
    /** In-process cache of the `/meta` payload — it never changes. */
    private metaCache;
    constructor(http: HttpClient);
    /** Construct a client with sane defaults. Synchronous — no I/O. */
    static create(options?: ClientOptions): AlQuranClient;
    /**
     * Async equivalent of {@link AlQuranClient.create}. Today this is just
     * `Promise.resolve(create(opts))`; the async signature reserves the
     * slot for future capability-probe work (e.g. preloading `/meta`) so
     * callers in async scope don't have to mix sync + async factories.
     */
    static createAsync(options?: ClientOptions): Promise<AlQuranClient>;
    /**
     * Fetch a single ayah by reference, in the default (uthmani) edition.
     *
     * @param number Global ayah number (1–6236) OR a sūrah-ayah reference
     *               such as `"2:255"`.
     */
    ayahByNumber(number: number | string, acceptEncoding?: Encoding): Promise<AyahResponse>;
    ayahByNumber(request: AyahByNumberRequest): Promise<AyahResponse>;
    /**
     * Fetch a single ayah by reference in one specific edition.
     *
     * @param number  Ayah number or `"S:A"` reference.
     * @param edition Edition identifier, e.g. `"quran-uthmani"` or `"en.sahih"`.
     */
    ayahByNumberEdition(number: number | string, edition: string, acceptEncoding?: Encoding): Promise<AyahResponse>;
    ayahByNumberEdition(request: AyahByNumberEditionRequest): Promise<AyahResponse>;
    /**
     * Fetch a single ayah across multiple editions in one call.
     *
     * @param number   Ayah number or `"S:A"` reference.
     * @param editions Edition identifiers, e.g. `["quran-uthmani", "en.sahih"]`.
     */
    ayahByNumberEditions(number: number | string, editions: string[], acceptEncoding?: Encoding): Promise<AyahListResponse>;
    ayahByNumberEditions(request: AyahByNumberEditionsRequest): Promise<AyahListResponse>;
    /** A random ayah in the default uthmani edition. */
    randomAyah(acceptEncoding?: Encoding): Promise<AyahResponse>;
    randomAyah(request: RandomAyahRequest): Promise<AyahResponse>;
    /** A random ayah in a specific edition. */
    randomAyahByEdition(edition: string, acceptEncoding?: Encoding): Promise<AyahResponse>;
    randomAyahByEdition(request: RandomAyahByEditionRequest): Promise<AyahResponse>;
    /** A random ayah across multiple editions. */
    randomAyahByEditions(editions: string[], acceptEncoding?: Encoding): Promise<AyahListResponse>;
    randomAyahByEditions(request: RandomAyahByEditionsRequest): Promise<AyahListResponse>;
    /** Fetch one sūrah in the default uthmani edition. */
    surah(number: number, options?: SectionOptions): Promise<SurahResponse>;
    surah(request: SurahRequest): Promise<SurahResponse>;
    /** Fetch one sūrah in a specific edition. */
    surahByEdition(number: number, edition: string, options?: SectionOptions): Promise<SurahResponse>;
    surahByEdition(request: SurahByEditionRequest): Promise<SurahResponse>;
    /**
     * Fetch one sūrah across multiple editions in a single call.
     *
     * @param surah    Sūrah number, 1–114.
     * @param editions Either an array of edition identifiers OR a single
     *                 comma-joined string. Both forms accepted upstream:
     *                   ["quran-uthmani", "en.sahih"]
     *                   "quran-uthmani,en.sahih"
     */
    surahByEditions(number: number, editions: string[] | string, options?: SectionOptions): Promise<SurahEditionsResponse>;
    surahByEditions(request: SurahByEditionsRequest): Promise<SurahEditionsResponse>;
    /** List all 114 sūrahs with their reference metadata. */
    surahList(acceptEncoding?: Encoding): Promise<SurahListResponse>;
    surahList(request: SurahListRequest): Promise<SurahListResponse>;
    /**
     * List all 114 sūrahs enriched with `firstPage` and
     * `firstAyahGlobalNumber` from the `/meta` endpoint — pairs `/surah`
     * with `/meta` in one helper so the consumer can render a fihrist
     * with page numbers without a second roundtrip. `/meta` is memoised
     * on the client instance.
     */
    surahListWithMeta(): Promise<SurahListWithMetaResponse>;
    juz(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
    juz(request: JuzRequest): Promise<QuranSegmentResponse>;
    juzByEdition(number: number, edition: string, options?: SectionOptions): Promise<QuranSegmentResponse>;
    juzByEdition(request: JuzByEditionRequest): Promise<QuranSegmentResponse>;
    hizbQuarter(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
    hizbQuarter(request: HizbQuarterRequest): Promise<QuranSegmentResponse>;
    hizbQuarterByEdition(number: number, edition: string, options?: SectionOptions): Promise<QuranSegmentResponse>;
    hizbQuarterByEdition(request: HizbQuarterByEditionRequest): Promise<QuranSegmentResponse>;
    manzil(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
    manzil(request: ManzilRequest): Promise<QuranSegmentResponse>;
    manzilByEdition(number: number, edition: string, options?: SectionOptions): Promise<QuranSegmentResponse>;
    manzilByEdition(request: ManzilByEditionRequest): Promise<QuranSegmentResponse>;
    /** Fetch one muṣḥaf page (1–604). */
    page(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
    page(request: PageRequest): Promise<QuranSegmentResponse>;
    pageByEdition(number: number, edition: string, options?: SectionOptions): Promise<QuranSegmentResponse>;
    pageByEdition(request: PageByEditionRequest): Promise<QuranSegmentResponse>;
    ruku(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
    ruku(request: RukuRequest): Promise<QuranSegmentResponse>;
    rukuByEdition(number: number, edition: string, options?: SectionOptions): Promise<QuranSegmentResponse>;
    rukuByEdition(request: RukuByEditionRequest): Promise<QuranSegmentResponse>;
    meta(acceptEncoding?: Encoding): Promise<MetaResponse>;
    meta(request: MetaRequest): Promise<MetaResponse>;
    /** Fetch + memoise `/meta` on this client instance. */
    private cachedMeta;
    quran(acceptEncoding?: Encoding): Promise<QuranResponse>;
    quran(request: QuranRequest): Promise<QuranResponse>;
    quranByEdition(edition: string, acceptEncoding?: Encoding): Promise<QuranResponse>;
    quranByEdition(request: QuranByEditionRequest): Promise<QuranResponse>;
    sajda(acceptEncoding?: Encoding): Promise<SajdaResponse>;
    sajda(request: SajdaRequest): Promise<SajdaResponse>;
    sajdaByEdition(edition: string, acceptEncoding?: Encoding): Promise<SajdaResponse>;
    sajdaByEdition(request: SajdaByEditionRequest): Promise<SajdaResponse>;
    /** Search the whole muṣḥaf for a keyword in all editions. */
    search(query: string, acceptEncoding?: Encoding): Promise<SearchResponse>;
    search(request: SearchRequest$1): Promise<SearchResponse>;
    /** Search within one specific sūrah. */
    searchBySurah(query: string, surahNumber: number, acceptEncoding?: Encoding): Promise<SearchResponse>;
    searchBySurah(request: SearchSurahRequest): Promise<SearchResponse>;
    /** Search within one sūrah, restricted to one language's editions. */
    searchBySurahLanguage(query: string, surahNumber: number, language: string, acceptEncoding?: Encoding): Promise<SearchResponse>;
    searchBySurahLanguage(request: SearchSurahLanguageRequest): Promise<SearchResponse>;
    /**
     * Search and enrich each result with the Arabic counterpart (from
     * `quran-uthmani`) and pre-computed character-offset highlights of
     * the query inside the match text.
     *
     * @param query   Search term.
     * @param options Tunables — see {@link SearchOptions}. The Arabic
     *                fetch is capped at the first 50 matches by default
     *                to bound API quota usage; set
     *                `arabicFetchLimit` to override.
     */
    searchEnriched(query: string, options?: SearchOptions): Promise<EnrichedSearchResponse>;
    searchBySurahEnriched(query: string, surahNumber: number, options?: SearchOptions): Promise<EnrichedSearchResponse>;
    searchBySurahLanguageEnriched(query: string, surahNumber: number, language: string, options?: SearchOptions): Promise<EnrichedSearchResponse>;
    private enrichSearchResponse;
    editions(): Promise<EditionListResponse>;
    editions(request: EditionListRequest): Promise<EditionListResponse>;
    editionTypes(acceptEncoding?: Encoding): Promise<StringListResponse>;
    editionTypes(request: EditionTypesRequest): Promise<StringListResponse>;
    editionsByType(type: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
    editionsByType(request: EditionTypeRequest): Promise<EditionListResponse>;
    editionFormats(acceptEncoding?: Encoding): Promise<StringListResponse>;
    editionFormats(request: EditionFormatsRequest): Promise<StringListResponse>;
    editionsByFormat(format: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
    editionsByFormat(request: EditionFormatRequest): Promise<EditionListResponse>;
    editionLanguages(acceptEncoding?: Encoding): Promise<StringListResponse>;
    editionLanguages(request: EditionLanguagesRequest): Promise<StringListResponse>;
    editionsByLanguage(language: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
    editionsByLanguage(request: EditionLanguageRequest): Promise<EditionListResponse>;
}

interface Logo {
    type?: string | null;
    url?: string | null;
}
interface Category {
    id: string;
    name: string;
    slug: string;
}
interface CompanyAlternative {
    id: string;
    name: string;
    description?: string | null;
    website?: string | null;
    logo?: Logo | null;
}
interface Company {
    id: string;
    name: string;
    description?: string | null;
    type?: string | null;
    website?: string | null;
    logo?: Logo | null;
    categories: Category[];
    alternatives: CompanyAlternative[];
}
interface CategoriesResponse {
    code: number;
    status: string;
    data: Category[];
}
interface CompaniesResponse {
    code: number;
    status: string;
    data: Company[];
}

type types$1_CategoriesResponse = CategoriesResponse;
type types$1_Category = Category;
type types$1_CompaniesResponse = CompaniesResponse;
type types$1_Company = Company;
type types$1_CompanyAlternative = CompanyAlternative;
type types$1_Logo = Logo;
declare namespace types$1 {
  export type { types$1_CategoriesResponse as CategoriesResponse, types$1_Category as Category, types$1_CompaniesResponse as CompaniesResponse, types$1_Company as Company, types$1_CompanyAlternative as CompanyAlternative, types$1_Logo as Logo };
}

declare class PaginationOptions {
    readonly limit?: number | null;
    readonly offset?: number | null;
    constructor(params?: {
        limit?: number | null;
        offset?: number | null;
    });
    toQuery(): QueryParams;
}

declare class CategoriesRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class CategoryCompaniesRequest {
    readonly slug: string;
    readonly options: PaginationOptions;
    constructor(slug: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class CompaniesRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class CompanyRequest {
    readonly id: string;
    constructor(id: string);
    path(): string;
}

declare class SearchRequest {
    readonly query: string;
    readonly options: PaginationOptions;
    constructor(query: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

type index$1_CategoriesRequest = CategoriesRequest;
declare const index$1_CategoriesRequest: typeof CategoriesRequest;
type index$1_CategoryCompaniesRequest = CategoryCompaniesRequest;
declare const index$1_CategoryCompaniesRequest: typeof CategoryCompaniesRequest;
type index$1_CompaniesRequest = CompaniesRequest;
declare const index$1_CompaniesRequest: typeof CompaniesRequest;
type index$1_CompanyRequest = CompanyRequest;
declare const index$1_CompanyRequest: typeof CompanyRequest;
type index$1_PaginationOptions = PaginationOptions;
declare const index$1_PaginationOptions: typeof PaginationOptions;
type index$1_SearchRequest = SearchRequest;
declare const index$1_SearchRequest: typeof SearchRequest;
declare namespace index$1 {
  export { index$1_CategoriesRequest as CategoriesRequest, index$1_CategoryCompaniesRequest as CategoryCompaniesRequest, index$1_CompaniesRequest as CompaniesRequest, index$1_CompanyRequest as CompanyRequest, index$1_PaginationOptions as PaginationOptions, index$1_SearchRequest as SearchRequest };
}

declare class BoycottIsraeliClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://api.boycottisraeli.biz/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): BoycottIsraeliClient;
    /** Async factory mirroring {@link BoycottIsraeliClient.create}. */
    static createAsync(options?: ClientOptions): Promise<BoycottIsraeliClient>;
    categories(request: CategoriesRequest): Promise<CategoriesResponse>;
    categoryCompanies(request: CategoryCompaniesRequest): Promise<CompaniesResponse>;
    companies(request: CompaniesRequest): Promise<CompaniesResponse>;
    company(request: CompanyRequest): Promise<CompaniesResponse>;
    search(request: SearchRequest): Promise<CompaniesResponse>;
}

interface SermonDatePart {
    name: string;
    shortname: string;
    number: string;
}
interface SermonDate {
    iso8601: string;
    month: SermonDatePart;
    day: SermonDatePart;
    year: string;
}
interface SermonEdition {
    language: string;
    format: string;
    url: string;
}
interface Sermon {
    title: string;
    date: SermonDate;
    type: string;
    source: string;
    editions: SermonEdition[];
}
interface MonthSermons {
    sermons: Sermon[];
    month: SermonDatePart;
}
interface SermonSource {
    name: string;
    handle: string;
    years: number[];
}
interface SermonLanguage {
    code: string;
    name: string;
}

type types_MonthSermons = MonthSermons;
type types_Sermon = Sermon;
type types_SermonDate = SermonDate;
type types_SermonDatePart = SermonDatePart;
type types_SermonEdition = SermonEdition;
type types_SermonLanguage = SermonLanguage;
type types_SermonSource = SermonSource;
declare namespace types {
  export type { types_MonthSermons as MonthSermons, types_Sermon as Sermon, types_SermonDate as SermonDate, types_SermonDatePart as SermonDatePart, types_SermonEdition as SermonEdition, types_SermonLanguage as SermonLanguage, types_SermonSource as SermonSource };
}

declare class LanguagesRequest {
    path(): string;
}

declare enum SermonType {
    Friday = "friday",
    Other = "other"
}

declare class MonthSermonsRequest {
    readonly source: string;
    readonly year: number;
    readonly month: number;
    readonly type: SermonType | null;
    constructor(source: string, year: number, month: number, type?: SermonType | null);
    path(): string;
}

declare class SourcesRequest {
    path(): string;
}

declare class YearSermonsRequest {
    readonly source: string;
    readonly year: number;
    readonly type: SermonType | null;
    constructor(source: string, year: number, type?: SermonType | null);
    path(): string;
}

type index_LanguagesRequest = LanguagesRequest;
declare const index_LanguagesRequest: typeof LanguagesRequest;
type index_MonthSermonsRequest = MonthSermonsRequest;
declare const index_MonthSermonsRequest: typeof MonthSermonsRequest;
type index_SermonType = SermonType;
declare const index_SermonType: typeof SermonType;
type index_SourcesRequest = SourcesRequest;
declare const index_SourcesRequest: typeof SourcesRequest;
type index_YearSermonsRequest = YearSermonsRequest;
declare const index_YearSermonsRequest: typeof YearSermonsRequest;
declare namespace index {
  export { index_LanguagesRequest as LanguagesRequest, index_MonthSermonsRequest as MonthSermonsRequest, index_SermonType as SermonType, index_SourcesRequest as SourcesRequest, index_YearSermonsRequest as YearSermonsRequest };
}

declare class SermonsClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://sermons.islamic.network/api";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): SermonsClient;
    /** Async factory mirroring {@link SermonsClient.create}. */
    static createAsync(options?: ClientOptions): Promise<SermonsClient>;
    sources(request: SourcesRequest): Promise<SermonSource[]>;
    languages(request: LanguagesRequest): Promise<SermonLanguage[]>;
    yearSermons(request: YearSermonsRequest): Promise<MonthSermons[]>;
    monthSermons(request: MonthSermonsRequest): Promise<MonthSermons>;
}

export { AlAdhanClient, enums$1 as AlAdhanEnums, index$3 as AlAdhanRequests, types$3 as AlAdhanTypes, AlQuranClient, enums as AlQuranEnums, index$2 as AlQuranRequests, types$2 as AlQuranTypes, type ApiError, ApiException, type BinaryResponse, BoycottIsraeliClient, index$1 as BoycottIsraeliRequests, types$1 as BoycottIsraeliTypes, type ClientOptions, SermonsClient, index as SermonsRequests, types as SermonsTypes };
