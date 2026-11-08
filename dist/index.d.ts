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
    requestJson<T>(method: string, path: string, query?: QueryParams, headers?: Record<string, string>, body?: unknown): Promise<T>;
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
interface HijriDate$2 {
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
    hijri: HijriDate$2;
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
    hijri: HijriDate$2;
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

type types$a_AsmaAlHusnaListResponse = AsmaAlHusnaListResponse;
type types$a_AsmaAlHusnaName = AsmaAlHusnaName;
type types$a_AsmaAlHusnaTranslation = AsmaAlHusnaTranslation;
type types$a_DateDesignation = DateDesignation;
type types$a_GeoLocation = GeoLocation;
type types$a_GregorianDate = GregorianDate;
type types$a_HijriCalendarDate = HijriCalendarDate;
type types$a_HijriCalendarListResponse = HijriCalendarListResponse;
type types$a_HijriCalendarSingleResponse = HijriCalendarSingleResponse;
type types$a_HijriHolidayListResponse = HijriHolidayListResponse;
type types$a_HijriNumericResponse = HijriNumericResponse;
type types$a_IslamicCalendarMethod = IslamicCalendarMethod;
type types$a_IslamicCalendarMethodsResponse = IslamicCalendarMethodsResponse;
type types$a_IslamicMonth = IslamicMonth;
type types$a_IslamicMonthsResponse = IslamicMonthsResponse;
type types$a_Month = Month;
type types$a_NextPrayerData = NextPrayerData;
type types$a_NextPrayerResponse = NextPrayerResponse;
type types$a_PrayerCalendarEntry = PrayerCalendarEntry;
type types$a_PrayerCalendarMonthResponse = PrayerCalendarMonthResponse;
type types$a_PrayerCalendarYearResponse = PrayerCalendarYearResponse;
type types$a_PrayerDate = PrayerDate;
type types$a_PrayerMeta = PrayerMeta;
type types$a_PrayerMethod = PrayerMethod;
type types$a_PrayerMethodDefinition = PrayerMethodDefinition;
type types$a_PrayerMethodsResponse = PrayerMethodsResponse;
type types$a_PrayerOffset = PrayerOffset;
type types$a_PrayerTimesData = PrayerTimesData;
type types$a_PrayerTimesResponse = PrayerTimesResponse;
type types$a_PrayerTimings = PrayerTimings;
type types$a_QiblaDirection = QiblaDirection;
type types$a_QiblaDirectionResponse = QiblaDirectionResponse;
type types$a_SpecialDay = SpecialDay;
type types$a_SpecialDaysResponse = SpecialDaysResponse;
type types$a_Weekday = Weekday;
declare namespace types$a {
  export type { types$a_AsmaAlHusnaListResponse as AsmaAlHusnaListResponse, types$a_AsmaAlHusnaName as AsmaAlHusnaName, types$a_AsmaAlHusnaTranslation as AsmaAlHusnaTranslation, types$a_DateDesignation as DateDesignation, types$a_GeoLocation as GeoLocation, types$a_GregorianDate as GregorianDate, types$a_HijriCalendarDate as HijriCalendarDate, types$a_HijriCalendarListResponse as HijriCalendarListResponse, types$a_HijriCalendarSingleResponse as HijriCalendarSingleResponse, HijriDate$2 as HijriDate, types$a_HijriHolidayListResponse as HijriHolidayListResponse, types$a_HijriNumericResponse as HijriNumericResponse, types$a_IslamicCalendarMethod as IslamicCalendarMethod, types$a_IslamicCalendarMethodsResponse as IslamicCalendarMethodsResponse, types$a_IslamicMonth as IslamicMonth, types$a_IslamicMonthsResponse as IslamicMonthsResponse, types$a_Month as Month, types$a_NextPrayerData as NextPrayerData, types$a_NextPrayerResponse as NextPrayerResponse, types$a_PrayerCalendarEntry as PrayerCalendarEntry, types$a_PrayerCalendarMonthResponse as PrayerCalendarMonthResponse, types$a_PrayerCalendarYearResponse as PrayerCalendarYearResponse, types$a_PrayerDate as PrayerDate, types$a_PrayerMeta as PrayerMeta, types$a_PrayerMethod as PrayerMethod, types$a_PrayerMethodDefinition as PrayerMethodDefinition, types$a_PrayerMethodsResponse as PrayerMethodsResponse, types$a_PrayerOffset as PrayerOffset, types$a_PrayerTimesData as PrayerTimesData, types$a_PrayerTimesResponse as PrayerTimesResponse, types$a_PrayerTimings as PrayerTimings, types$a_QiblaDirection as QiblaDirection, types$a_QiblaDirectionResponse as QiblaDirectionResponse, types$a_SpecialDay as SpecialDay, types$a_SpecialDaysResponse as SpecialDaysResponse, types$a_Weekday as Weekday };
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
declare enum GeocodingProvider {
    HERE = "here",
    GOOGLE = "google"
}

type enums$1_CalendarMethod = CalendarMethod;
declare const enums$1_CalendarMethod: typeof CalendarMethod;
type enums$1_GeocodingProvider = GeocodingProvider;
declare const enums$1_GeocodingProvider: typeof GeocodingProvider;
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
  export { enums$1_CalendarMethod as CalendarMethod, ContentEncoding$1 as ContentEncoding, enums$1_GeocodingProvider as GeocodingProvider, enums$1_LatitudeAdjustmentMethod as LatitudeAdjustmentMethod, enums$1_PrayerCalculationMethod as PrayerCalculationMethod, enums$1_PrayerMidnightMode as PrayerMidnightMode, enums$1_PrayerSchool as PrayerSchool, enums$1_PrayerShafaq as PrayerShafaq };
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
    /**
     * Supply with `geocodingKey` to geocode addresses against your own provider
     * account. Doing so bills the lookup to you rather than to AlAdhan, and
     * returns the real co-ordinates in the response meta instead of masked
     * placeholders. Both must be given together or neither is sent.
     */
    readonly geocodingProvider?: GeocodingProvider | null;
    /** Your API key for `geocodingProvider`. */
    readonly geocodingKey?: string | null;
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
        geocodingProvider?: GeocodingProvider | null;
        geocodingKey?: string | null;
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

type index$9_AsmaAlHusnaAllRequest = AsmaAlHusnaAllRequest;
declare const index$9_AsmaAlHusnaAllRequest: typeof AsmaAlHusnaAllRequest;
type index$9_AsmaAlHusnaByNumberRequest = AsmaAlHusnaByNumberRequest;
declare const index$9_AsmaAlHusnaByNumberRequest: typeof AsmaAlHusnaByNumberRequest;
type index$9_CalendarByAddressDateRangeRequest = CalendarByAddressDateRangeRequest;
declare const index$9_CalendarByAddressDateRangeRequest: typeof CalendarByAddressDateRangeRequest;
type index$9_CalendarByCityDateRangeRequest = CalendarByCityDateRangeRequest;
declare const index$9_CalendarByCityDateRangeRequest: typeof CalendarByCityDateRangeRequest;
type index$9_CalendarByCoordinatesDateRangeRequest = CalendarByCoordinatesDateRangeRequest;
declare const index$9_CalendarByCoordinatesDateRangeRequest: typeof CalendarByCoordinatesDateRangeRequest;
type index$9_CalendarOptions = CalendarOptions;
declare const index$9_CalendarOptions: typeof CalendarOptions;
type index$9_DailyPrayerTimesByAddressRequest = DailyPrayerTimesByAddressRequest;
declare const index$9_DailyPrayerTimesByAddressRequest: typeof DailyPrayerTimesByAddressRequest;
type index$9_DailyPrayerTimesByCityRequest = DailyPrayerTimesByCityRequest;
declare const index$9_DailyPrayerTimesByCityRequest: typeof DailyPrayerTimesByCityRequest;
type index$9_DailyPrayerTimesByCoordinatesRequest = DailyPrayerTimesByCoordinatesRequest;
declare const index$9_DailyPrayerTimesByCoordinatesRequest: typeof DailyPrayerTimesByCoordinatesRequest;
type index$9_GToHCalendarRequest = GToHCalendarRequest;
declare const index$9_GToHCalendarRequest: typeof GToHCalendarRequest;
type index$9_GToHRequest = GToHRequest;
declare const index$9_GToHRequest: typeof GToHRequest;
type index$9_GregorianCalendarByAddressMonthRequest = GregorianCalendarByAddressMonthRequest;
declare const index$9_GregorianCalendarByAddressMonthRequest: typeof GregorianCalendarByAddressMonthRequest;
type index$9_GregorianCalendarByAddressYearRequest = GregorianCalendarByAddressYearRequest;
declare const index$9_GregorianCalendarByAddressYearRequest: typeof GregorianCalendarByAddressYearRequest;
type index$9_GregorianCalendarByCityMonthRequest = GregorianCalendarByCityMonthRequest;
declare const index$9_GregorianCalendarByCityMonthRequest: typeof GregorianCalendarByCityMonthRequest;
type index$9_GregorianCalendarByCityYearRequest = GregorianCalendarByCityYearRequest;
declare const index$9_GregorianCalendarByCityYearRequest: typeof GregorianCalendarByCityYearRequest;
type index$9_GregorianCalendarByCoordinatesMonthRequest = GregorianCalendarByCoordinatesMonthRequest;
declare const index$9_GregorianCalendarByCoordinatesMonthRequest: typeof GregorianCalendarByCoordinatesMonthRequest;
type index$9_GregorianCalendarByCoordinatesYearRequest = GregorianCalendarByCoordinatesYearRequest;
declare const index$9_GregorianCalendarByCoordinatesYearRequest: typeof GregorianCalendarByCoordinatesYearRequest;
type index$9_HToGCalendarRequest = HToGCalendarRequest;
declare const index$9_HToGCalendarRequest: typeof HToGCalendarRequest;
type index$9_HToGRequest = HToGRequest;
declare const index$9_HToGRequest: typeof HToGRequest;
type index$9_HijriCalendarByAddressMonthRequest = HijriCalendarByAddressMonthRequest;
declare const index$9_HijriCalendarByAddressMonthRequest: typeof HijriCalendarByAddressMonthRequest;
type index$9_HijriCalendarByAddressYearRequest = HijriCalendarByAddressYearRequest;
declare const index$9_HijriCalendarByAddressYearRequest: typeof HijriCalendarByAddressYearRequest;
type index$9_HijriCalendarByCityMonthRequest = HijriCalendarByCityMonthRequest;
declare const index$9_HijriCalendarByCityMonthRequest: typeof HijriCalendarByCityMonthRequest;
type index$9_HijriCalendarByCityYearRequest = HijriCalendarByCityYearRequest;
declare const index$9_HijriCalendarByCityYearRequest: typeof HijriCalendarByCityYearRequest;
type index$9_HijriCalendarByCoordinatesMonthRequest = HijriCalendarByCoordinatesMonthRequest;
declare const index$9_HijriCalendarByCoordinatesMonthRequest: typeof HijriCalendarByCoordinatesMonthRequest;
type index$9_HijriCalendarByCoordinatesYearRequest = HijriCalendarByCoordinatesYearRequest;
declare const index$9_HijriCalendarByCoordinatesYearRequest: typeof HijriCalendarByCoordinatesYearRequest;
type index$9_HijriHolidaysRequest = HijriHolidaysRequest;
declare const index$9_HijriHolidaysRequest: typeof HijriHolidaysRequest;
type index$9_IslamicHolidaysByHijriYearRequest = IslamicHolidaysByHijriYearRequest;
declare const index$9_IslamicHolidaysByHijriYearRequest: typeof IslamicHolidaysByHijriYearRequest;
type index$9_IslamicYearFromGregorianForRamadanRequest = IslamicYearFromGregorianForRamadanRequest;
declare const index$9_IslamicYearFromGregorianForRamadanRequest: typeof IslamicYearFromGregorianForRamadanRequest;
type index$9_NextHijriHolidayRequest = NextHijriHolidayRequest;
declare const index$9_NextHijriHolidayRequest: typeof NextHijriHolidayRequest;
type index$9_NextPrayerByAddressRequest = NextPrayerByAddressRequest;
declare const index$9_NextPrayerByAddressRequest: typeof NextPrayerByAddressRequest;
type index$9_NextPrayerByCoordinatesRequest = NextPrayerByCoordinatesRequest;
declare const index$9_NextPrayerByCoordinatesRequest: typeof NextPrayerByCoordinatesRequest;
type index$9_PrayerTimesOptions = PrayerTimesOptions;
declare const index$9_PrayerTimesOptions: typeof PrayerTimesOptions;
type index$9_PrayerTimesTune = PrayerTimesTune;
declare const index$9_PrayerTimesTune: typeof PrayerTimesTune;
type index$9_QiblaCompassRequest = QiblaCompassRequest;
declare const index$9_QiblaCompassRequest: typeof QiblaCompassRequest;
type index$9_QiblaDirectionRequest = QiblaDirectionRequest;
declare const index$9_QiblaDirectionRequest: typeof QiblaDirectionRequest;
declare namespace index$9 {
  export { index$9_AsmaAlHusnaAllRequest as AsmaAlHusnaAllRequest, index$9_AsmaAlHusnaByNumberRequest as AsmaAlHusnaByNumberRequest, index$9_CalendarByAddressDateRangeRequest as CalendarByAddressDateRangeRequest, index$9_CalendarByCityDateRangeRequest as CalendarByCityDateRangeRequest, index$9_CalendarByCoordinatesDateRangeRequest as CalendarByCoordinatesDateRangeRequest, index$9_CalendarOptions as CalendarOptions, index$9_DailyPrayerTimesByAddressRequest as DailyPrayerTimesByAddressRequest, index$9_DailyPrayerTimesByCityRequest as DailyPrayerTimesByCityRequest, index$9_DailyPrayerTimesByCoordinatesRequest as DailyPrayerTimesByCoordinatesRequest, index$9_GToHCalendarRequest as GToHCalendarRequest, index$9_GToHRequest as GToHRequest, index$9_GregorianCalendarByAddressMonthRequest as GregorianCalendarByAddressMonthRequest, index$9_GregorianCalendarByAddressYearRequest as GregorianCalendarByAddressYearRequest, index$9_GregorianCalendarByCityMonthRequest as GregorianCalendarByCityMonthRequest, index$9_GregorianCalendarByCityYearRequest as GregorianCalendarByCityYearRequest, index$9_GregorianCalendarByCoordinatesMonthRequest as GregorianCalendarByCoordinatesMonthRequest, index$9_GregorianCalendarByCoordinatesYearRequest as GregorianCalendarByCoordinatesYearRequest, index$9_HToGCalendarRequest as HToGCalendarRequest, index$9_HToGRequest as HToGRequest, index$9_HijriCalendarByAddressMonthRequest as HijriCalendarByAddressMonthRequest, index$9_HijriCalendarByAddressYearRequest as HijriCalendarByAddressYearRequest, index$9_HijriCalendarByCityMonthRequest as HijriCalendarByCityMonthRequest, index$9_HijriCalendarByCityYearRequest as HijriCalendarByCityYearRequest, index$9_HijriCalendarByCoordinatesMonthRequest as HijriCalendarByCoordinatesMonthRequest, index$9_HijriCalendarByCoordinatesYearRequest as HijriCalendarByCoordinatesYearRequest, index$9_HijriHolidaysRequest as HijriHolidaysRequest, index$9_IslamicHolidaysByHijriYearRequest as IslamicHolidaysByHijriYearRequest, index$9_IslamicYearFromGregorianForRamadanRequest as IslamicYearFromGregorianForRamadanRequest, index$9_NextHijriHolidayRequest as NextHijriHolidayRequest, index$9_NextPrayerByAddressRequest as NextPrayerByAddressRequest, index$9_NextPrayerByCoordinatesRequest as NextPrayerByCoordinatesRequest, index$9_PrayerTimesOptions as PrayerTimesOptions, index$9_PrayerTimesTune as PrayerTimesTune, index$9_QiblaCompassRequest as QiblaCompassRequest, index$9_QiblaDirectionRequest as QiblaDirectionRequest };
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

type types$9_Ayah = Ayah;
type types$9_AyahListResponse = AyahListResponse;
type types$9_AyahResponse = AyahResponse;
type types$9_AyahWithEdition = AyahWithEdition;
type types$9_AyahWithEditionListResponse = AyahWithEditionListResponse;
type types$9_AyahWithEditionResponse = AyahWithEditionResponse;
type types$9_Edition = Edition;
type types$9_EditionListResponse = EditionListResponse;
type types$9_EnrichedSearchMatch = EnrichedSearchMatch;
type types$9_EnrichedSearchResponse = EnrichedSearchResponse;
type types$9_EnrichedSearchResult = EnrichedSearchResult;
type types$9_HighlightRange = HighlightRange;
type types$9_MetaCount = MetaCount;
type types$9_MetaData = MetaData;
type types$9_MetaReference = MetaReference;
type types$9_MetaResponse = MetaResponse;
type types$9_MetaSajdaReference = MetaSajdaReference;
type types$9_MetaSajdaSection = MetaSajdaSection;
type types$9_MetaSection = MetaSection;
type types$9_MetaSurahReference = MetaSurahReference;
type types$9_MetaSurahSection = MetaSurahSection;
type types$9_Quran = Quran;
type types$9_QuranResponse = QuranResponse;
type types$9_QuranSegment = QuranSegment;
type types$9_QuranSegmentResponse = QuranSegmentResponse;
type types$9_QuranSegmentWithEdition = QuranSegmentWithEdition;
type types$9_QuranSegmentWithEditionResponse = QuranSegmentWithEditionResponse;
type types$9_QuranSurah = QuranSurah;
type types$9_SajdaAyah = SajdaAyah;
type types$9_SajdaData = SajdaData;
type types$9_SajdaInfo = SajdaInfo;
type types$9_SajdaResponse = SajdaResponse;
type types$9_SearchEdition = SearchEdition;
type types$9_SearchMatch = SearchMatch;
type types$9_SearchOptions = SearchOptions;
type types$9_SearchResponse = SearchResponse;
type types$9_SearchResult = SearchResult;
type types$9_StringListResponse = StringListResponse;
type types$9_Surah = Surah;
type types$9_SurahEditionsResponse = SurahEditionsResponse;
type types$9_SurahListResponse = SurahListResponse;
type types$9_SurahListWithMetaResponse = SurahListWithMetaResponse;
type types$9_SurahReference = SurahReference;
type types$9_SurahReferenceWithMeta = SurahReferenceWithMeta;
type types$9_SurahResponse = SurahResponse;
type types$9_SurahWithEdition = SurahWithEdition;
declare namespace types$9 {
  export type { types$9_Ayah as Ayah, types$9_AyahListResponse as AyahListResponse, types$9_AyahResponse as AyahResponse, types$9_AyahWithEdition as AyahWithEdition, types$9_AyahWithEditionListResponse as AyahWithEditionListResponse, types$9_AyahWithEditionResponse as AyahWithEditionResponse, types$9_Edition as Edition, types$9_EditionListResponse as EditionListResponse, types$9_EnrichedSearchMatch as EnrichedSearchMatch, types$9_EnrichedSearchResponse as EnrichedSearchResponse, types$9_EnrichedSearchResult as EnrichedSearchResult, types$9_HighlightRange as HighlightRange, types$9_MetaCount as MetaCount, types$9_MetaData as MetaData, types$9_MetaReference as MetaReference, types$9_MetaResponse as MetaResponse, types$9_MetaSajdaReference as MetaSajdaReference, types$9_MetaSajdaSection as MetaSajdaSection, types$9_MetaSection as MetaSection, types$9_MetaSurahReference as MetaSurahReference, types$9_MetaSurahSection as MetaSurahSection, types$9_Quran as Quran, types$9_QuranResponse as QuranResponse, types$9_QuranSegment as QuranSegment, types$9_QuranSegmentResponse as QuranSegmentResponse, types$9_QuranSegmentWithEdition as QuranSegmentWithEdition, types$9_QuranSegmentWithEditionResponse as QuranSegmentWithEditionResponse, types$9_QuranSurah as QuranSurah, types$9_SajdaAyah as SajdaAyah, types$9_SajdaData as SajdaData, types$9_SajdaInfo as SajdaInfo, types$9_SajdaResponse as SajdaResponse, types$9_SearchEdition as SearchEdition, types$9_SearchMatch as SearchMatch, types$9_SearchOptions as SearchOptions, types$9_SearchResponse as SearchResponse, types$9_SearchResult as SearchResult, types$9_StringListResponse as StringListResponse, types$9_Surah as Surah, types$9_SurahEditionsResponse as SurahEditionsResponse, types$9_SurahListResponse as SurahListResponse, types$9_SurahListWithMetaResponse as SurahListWithMetaResponse, types$9_SurahReference as SurahReference, types$9_SurahReferenceWithMeta as SurahReferenceWithMeta, types$9_SurahResponse as SurahResponse, types$9_SurahWithEdition as SurahWithEdition };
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

declare class SearchRequest$6 {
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

type index$8_AyahByNumberEditionRequest = AyahByNumberEditionRequest;
declare const index$8_AyahByNumberEditionRequest: typeof AyahByNumberEditionRequest;
type index$8_AyahByNumberEditionsRequest = AyahByNumberEditionsRequest;
declare const index$8_AyahByNumberEditionsRequest: typeof AyahByNumberEditionsRequest;
type index$8_AyahByNumberRequest = AyahByNumberRequest;
declare const index$8_AyahByNumberRequest: typeof AyahByNumberRequest;
type index$8_EditionFormatRequest = EditionFormatRequest;
declare const index$8_EditionFormatRequest: typeof EditionFormatRequest;
type index$8_EditionFormatsRequest = EditionFormatsRequest;
declare const index$8_EditionFormatsRequest: typeof EditionFormatsRequest;
type index$8_EditionLanguageRequest = EditionLanguageRequest;
declare const index$8_EditionLanguageRequest: typeof EditionLanguageRequest;
type index$8_EditionLanguagesRequest = EditionLanguagesRequest;
declare const index$8_EditionLanguagesRequest: typeof EditionLanguagesRequest;
type index$8_EditionListRequest = EditionListRequest;
declare const index$8_EditionListRequest: typeof EditionListRequest;
type index$8_EditionTypeRequest = EditionTypeRequest;
declare const index$8_EditionTypeRequest: typeof EditionTypeRequest;
type index$8_EditionTypesRequest = EditionTypesRequest;
declare const index$8_EditionTypesRequest: typeof EditionTypesRequest;
type index$8_HizbQuarterByEditionRequest = HizbQuarterByEditionRequest;
declare const index$8_HizbQuarterByEditionRequest: typeof HizbQuarterByEditionRequest;
type index$8_HizbQuarterRequest = HizbQuarterRequest;
declare const index$8_HizbQuarterRequest: typeof HizbQuarterRequest;
type index$8_JuzByEditionRequest = JuzByEditionRequest;
declare const index$8_JuzByEditionRequest: typeof JuzByEditionRequest;
type index$8_JuzRequest = JuzRequest;
declare const index$8_JuzRequest: typeof JuzRequest;
type index$8_ManzilByEditionRequest = ManzilByEditionRequest;
declare const index$8_ManzilByEditionRequest: typeof ManzilByEditionRequest;
type index$8_ManzilRequest = ManzilRequest;
declare const index$8_ManzilRequest: typeof ManzilRequest;
type index$8_MetaRequest = MetaRequest;
declare const index$8_MetaRequest: typeof MetaRequest;
type index$8_PageByEditionRequest = PageByEditionRequest;
declare const index$8_PageByEditionRequest: typeof PageByEditionRequest;
type index$8_PageRequest = PageRequest;
declare const index$8_PageRequest: typeof PageRequest;
type index$8_QuranByEditionRequest = QuranByEditionRequest;
declare const index$8_QuranByEditionRequest: typeof QuranByEditionRequest;
type index$8_QuranRequest = QuranRequest;
declare const index$8_QuranRequest: typeof QuranRequest;
type index$8_RandomAyahByEditionRequest = RandomAyahByEditionRequest;
declare const index$8_RandomAyahByEditionRequest: typeof RandomAyahByEditionRequest;
type index$8_RandomAyahByEditionsRequest = RandomAyahByEditionsRequest;
declare const index$8_RandomAyahByEditionsRequest: typeof RandomAyahByEditionsRequest;
type index$8_RandomAyahRequest = RandomAyahRequest;
declare const index$8_RandomAyahRequest: typeof RandomAyahRequest;
type index$8_RukuByEditionRequest = RukuByEditionRequest;
declare const index$8_RukuByEditionRequest: typeof RukuByEditionRequest;
type index$8_RukuRequest = RukuRequest;
declare const index$8_RukuRequest: typeof RukuRequest;
type index$8_SajdaByEditionRequest = SajdaByEditionRequest;
declare const index$8_SajdaByEditionRequest: typeof SajdaByEditionRequest;
type index$8_SajdaRequest = SajdaRequest;
declare const index$8_SajdaRequest: typeof SajdaRequest;
type index$8_SearchSurahLanguageRequest = SearchSurahLanguageRequest;
declare const index$8_SearchSurahLanguageRequest: typeof SearchSurahLanguageRequest;
type index$8_SearchSurahRequest = SearchSurahRequest;
declare const index$8_SearchSurahRequest: typeof SearchSurahRequest;
type index$8_SectionOptions = SectionOptions;
declare const index$8_SectionOptions: typeof SectionOptions;
type index$8_SurahByEditionRequest = SurahByEditionRequest;
declare const index$8_SurahByEditionRequest: typeof SurahByEditionRequest;
type index$8_SurahByEditionsRequest = SurahByEditionsRequest;
declare const index$8_SurahByEditionsRequest: typeof SurahByEditionsRequest;
type index$8_SurahListRequest = SurahListRequest;
declare const index$8_SurahListRequest: typeof SurahListRequest;
type index$8_SurahRequest = SurahRequest;
declare const index$8_SurahRequest: typeof SurahRequest;
declare namespace index$8 {
  export { index$8_AyahByNumberEditionRequest as AyahByNumberEditionRequest, index$8_AyahByNumberEditionsRequest as AyahByNumberEditionsRequest, index$8_AyahByNumberRequest as AyahByNumberRequest, index$8_EditionFormatRequest as EditionFormatRequest, index$8_EditionFormatsRequest as EditionFormatsRequest, index$8_EditionLanguageRequest as EditionLanguageRequest, index$8_EditionLanguagesRequest as EditionLanguagesRequest, index$8_EditionListRequest as EditionListRequest, index$8_EditionTypeRequest as EditionTypeRequest, index$8_EditionTypesRequest as EditionTypesRequest, index$8_HizbQuarterByEditionRequest as HizbQuarterByEditionRequest, index$8_HizbQuarterRequest as HizbQuarterRequest, index$8_JuzByEditionRequest as JuzByEditionRequest, index$8_JuzRequest as JuzRequest, index$8_ManzilByEditionRequest as ManzilByEditionRequest, index$8_ManzilRequest as ManzilRequest, index$8_MetaRequest as MetaRequest, index$8_PageByEditionRequest as PageByEditionRequest, index$8_PageRequest as PageRequest, index$8_QuranByEditionRequest as QuranByEditionRequest, index$8_QuranRequest as QuranRequest, index$8_RandomAyahByEditionRequest as RandomAyahByEditionRequest, index$8_RandomAyahByEditionsRequest as RandomAyahByEditionsRequest, index$8_RandomAyahRequest as RandomAyahRequest, index$8_RukuByEditionRequest as RukuByEditionRequest, index$8_RukuRequest as RukuRequest, index$8_SajdaByEditionRequest as SajdaByEditionRequest, index$8_SajdaRequest as SajdaRequest, SearchRequest$6 as SearchRequest, index$8_SearchSurahLanguageRequest as SearchSurahLanguageRequest, index$8_SearchSurahRequest as SearchSurahRequest, index$8_SectionOptions as SectionOptions, index$8_SurahByEditionRequest as SurahByEditionRequest, index$8_SurahByEditionsRequest as SurahByEditionsRequest, index$8_SurahListRequest as SurahListRequest, index$8_SurahRequest as SurahRequest };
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
    search(request: SearchRequest$6): Promise<SearchResponse>;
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

type types$8_CategoriesResponse = CategoriesResponse;
type types$8_Category = Category;
type types$8_CompaniesResponse = CompaniesResponse;
type types$8_Company = Company;
type types$8_CompanyAlternative = CompanyAlternative;
type types$8_Logo = Logo;
declare namespace types$8 {
  export type { types$8_CategoriesResponse as CategoriesResponse, types$8_Category as Category, types$8_CompaniesResponse as CompaniesResponse, types$8_Company as Company, types$8_CompanyAlternative as CompanyAlternative, types$8_Logo as Logo };
}

declare class PaginationOptions$1 {
    readonly limit?: number | null;
    readonly offset?: number | null;
    constructor(params?: {
        limit?: number | null;
        offset?: number | null;
    });
    toQuery(): QueryParams;
}

declare class CategoriesRequest {
    readonly options: PaginationOptions$1;
    constructor(options?: PaginationOptions$1);
    path(): string;
    toQuery(): QueryParams;
}

declare class CategoryCompaniesRequest {
    readonly slug: string;
    readonly options: PaginationOptions$1;
    constructor(slug: string, options?: PaginationOptions$1);
    path(): string;
    toQuery(): QueryParams;
}

declare class CompaniesRequest {
    readonly options: PaginationOptions$1;
    constructor(options?: PaginationOptions$1);
    path(): string;
    toQuery(): QueryParams;
}

declare class CompanyRequest {
    readonly id: string;
    constructor(id: string);
    path(): string;
}

declare class SearchRequest$5 {
    readonly query: string;
    readonly options: PaginationOptions$1;
    constructor(query: string, options?: PaginationOptions$1);
    path(): string;
    toQuery(): QueryParams;
}

type index$7_CategoriesRequest = CategoriesRequest;
declare const index$7_CategoriesRequest: typeof CategoriesRequest;
type index$7_CategoryCompaniesRequest = CategoryCompaniesRequest;
declare const index$7_CategoryCompaniesRequest: typeof CategoryCompaniesRequest;
type index$7_CompaniesRequest = CompaniesRequest;
declare const index$7_CompaniesRequest: typeof CompaniesRequest;
type index$7_CompanyRequest = CompanyRequest;
declare const index$7_CompanyRequest: typeof CompanyRequest;
declare namespace index$7 {
  export { index$7_CategoriesRequest as CategoriesRequest, index$7_CategoryCompaniesRequest as CategoryCompaniesRequest, index$7_CompaniesRequest as CompaniesRequest, index$7_CompanyRequest as CompanyRequest, PaginationOptions$1 as PaginationOptions, SearchRequest$5 as SearchRequest };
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
    search(request: SearchRequest$5): Promise<CompaniesResponse>;
}

/**
 * Shared conventions for the ilm content APIs
 * (pray, events, people, quotes, stories — `<name>.api.islamic.network`).
 *
 * Every response is an envelope `{ code, status, data }`; list endpoints add a
 * `meta` pagination sibling. Prose fields are maps of BCP 47 language code to
 * `{ raw, html }` renditions (`raw` is the authored Markdown). Optional or
 * empty fields are omitted from the JSON entirely — never `null`, never `""`.
 */
/** Pagination block carried by list endpoints alongside `data`. */
interface Meta {
    total: number;
    page: number;
    limit: number;
    pages: number;
}
/** A prose rendition: `raw` is the authored Markdown, `html` is rendered from it. */
interface Prose {
    raw: string;
    html: string;
}
/** Language-keyed prose, e.g. `{ "en": { raw, html } }`. Keys are BCP 47 tags. */
type ProseMap = Record<string, Prose>;
/**
 * Language-keyed strings (names, titles, honorifics, translations).
 * Keys are BCP 47 tags: `ar`, `en`, `ur`, … and `ar-Latn` for transliteration.
 */
type LocalizedText = Record<string, string>;
/** The `{ code, status, data }` envelope every ilm API response is wrapped in. */
interface Envelope<T> {
    code: number;
    status: string;
    data: T;
}
/** A paginated list envelope: `data` is the array, `meta` the pagination block. */
interface ListEnvelope<T> extends Envelope<T[]> {
    meta: Meta;
}
/** The `data` object returned by every ilm `/search?q=` endpoint. */
interface SearchData<T> {
    query: string;
    total: number;
    results: T[];
}
/** Search responses carry `meta` alongside the `{ query, total, results }` data. */
interface SearchEnvelope<T> extends Envelope<SearchData<T>> {
    meta: Meta;
}

type types$7_Envelope<T> = Envelope<T>;
type types$7_ListEnvelope<T> = ListEnvelope<T>;
type types$7_LocalizedText = LocalizedText;
type types$7_Meta = Meta;
type types$7_Prose = Prose;
type types$7_ProseMap = ProseMap;
type types$7_SearchData<T> = SearchData<T>;
type types$7_SearchEnvelope<T> = SearchEnvelope<T>;
declare namespace types$7 {
  export type { types$7_Envelope as Envelope, types$7_ListEnvelope as ListEnvelope, types$7_LocalizedText as LocalizedText, types$7_Meta as Meta, types$7_Prose as Prose, types$7_ProseMap as ProseMap, types$7_SearchData as SearchData, types$7_SearchEnvelope as SearchEnvelope };
}

/**
 * What kind of occasion an event is. Optional on every event (absent until
 * categorised). The contract enum is additive — more values may be
 * introduced — so unknown strings remain assignable.
 */
type EventCategory = "observance" | "birth" | "passing" | "historical" | (string & {});
/** The Hijri anniversary an event is observed on — the calendar key. */
interface EventDate$1 {
    month: number;
    day: number;
}
/**
 * When an event actually happened. Either calendar's year may be omitted
 * (pre-Hijra events have only `gregorian`); timeless anniversaries omit
 * `year` entirely.
 */
interface EventYear {
    hijri?: number;
    gregorian?: number;
}
/** A person link carrying the ecosystem-wide slug; `url` points into the people registry. */
interface EventPerson {
    slug: string;
    name: LocalizedText;
    url: string;
}
/** Cross-links into sibling APIs; `day` is the pray API's record for the observed date. */
interface EventLinks {
    day?: string;
}
/** An event summary as returned by `/events` (no people/description). */
interface EventSummary {
    slug: string;
    title: LocalizedText;
    category?: EventCategory;
    date: EventDate$1;
    year?: EventYear;
    url: string;
}
/** `GET /events/{slug}` — the full event. */
interface EventDetail {
    id: string;
    slug: string;
    url: string;
    title: LocalizedText;
    category?: EventCategory;
    date: EventDate$1;
    year?: EventYear;
    description?: ProseMap;
    people?: EventPerson[];
    source?: string;
    links?: EventLinks;
}
/** An event item on the day/today calendar endpoints (the date is the path). */
interface CalendarEvent {
    slug: string;
    title: LocalizedText;
    category?: EventCategory;
    year?: EventYear;
    people?: EventPerson[];
    url: string;
}
/** An event item on the month calendar endpoint — same shape plus its date. */
interface CalendarMonthEvent extends CalendarEvent {
    date: EventDate$1;
}
/** A Hijri month reference. */
interface MonthRef$1 {
    number: number;
    name: LocalizedText;
}
interface HijriDate$1 {
    year: number;
    month: number;
    day: number;
}
interface CalendarDate$1 {
    gregorian: string;
    hijri: HijriDate$1;
}
/** `GET /calendar/{month}/{day}` — events observed on a Hijri day. */
interface CalendarDay {
    date: EventDate$1;
    month: MonthRef$1;
    events: CalendarEvent[];
    links?: EventLinks;
}
/** `GET /calendar/{month}` — events observed in a Hijri month. */
interface CalendarMonth {
    month: MonthRef$1;
    events: CalendarMonthEvent[];
}
/**
 * `GET /calendar/today` — Gregorian → Hijri resolver. `month` and `next` are
 * contractually present even when null; `next` is the next upcoming event, wrapping.
 */
interface CalendarToday$1 {
    date: CalendarDate$1;
    month: MonthRef$1 | null;
    events: CalendarEvent[];
    links?: EventLinks;
    next: EventSummary | null;
}
/** A person referenced by events, as returned by `/people`; `registry` is the canonical record. */
interface EventsPersonSummary {
    slug: string;
    name: LocalizedText;
    events: number;
    url: string;
    registry: string;
}
/** The person block on `/people/{slug}/events`. */
interface PersonRef {
    slug: string;
    name: LocalizedText;
    registry: string;
}
/** `GET /people/{slug}/events` — events involving a person. */
interface PersonEventsData$1 {
    person: PersonRef;
    events: EventSummary[];
}
interface PersonEventsResponse$1 extends Envelope<PersonEventsData$1> {
    meta: Meta;
}
/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
interface EventsSearchResult {
    type: string;
    matched_in: string[];
    id: string;
    slug: string;
    title: LocalizedText;
    category?: EventCategory;
    date: EventDate$1;
    year?: EventYear;
    url: string;
}
type EventsResponse = ListEnvelope<EventSummary>;
type EventResponse = Envelope<EventDetail>;
type CalendarDayResponse = Envelope<CalendarDay>;
type CalendarMonthResponse = Envelope<CalendarMonth>;
type CalendarTodayResponse$1 = Envelope<CalendarToday$1>;
type EventsPeopleResponse = ListEnvelope<EventsPersonSummary>;
type EventsSearchResponse = SearchEnvelope<EventsSearchResult>;

type types$6_CalendarDay = CalendarDay;
type types$6_CalendarDayResponse = CalendarDayResponse;
type types$6_CalendarEvent = CalendarEvent;
type types$6_CalendarMonth = CalendarMonth;
type types$6_CalendarMonthEvent = CalendarMonthEvent;
type types$6_CalendarMonthResponse = CalendarMonthResponse;
type types$6_EventCategory = EventCategory;
type types$6_EventDetail = EventDetail;
type types$6_EventLinks = EventLinks;
type types$6_EventPerson = EventPerson;
type types$6_EventResponse = EventResponse;
type types$6_EventSummary = EventSummary;
type types$6_EventYear = EventYear;
type types$6_EventsPeopleResponse = EventsPeopleResponse;
type types$6_EventsPersonSummary = EventsPersonSummary;
type types$6_EventsResponse = EventsResponse;
type types$6_EventsSearchResponse = EventsSearchResponse;
type types$6_EventsSearchResult = EventsSearchResult;
type types$6_PersonRef = PersonRef;
declare namespace types$6 {
  export type { CalendarDate$1 as CalendarDate, types$6_CalendarDay as CalendarDay, types$6_CalendarDayResponse as CalendarDayResponse, types$6_CalendarEvent as CalendarEvent, types$6_CalendarMonth as CalendarMonth, types$6_CalendarMonthEvent as CalendarMonthEvent, types$6_CalendarMonthResponse as CalendarMonthResponse, CalendarToday$1 as CalendarToday, CalendarTodayResponse$1 as CalendarTodayResponse, types$6_EventCategory as EventCategory, EventDate$1 as EventDate, types$6_EventDetail as EventDetail, types$6_EventLinks as EventLinks, types$6_EventPerson as EventPerson, types$6_EventResponse as EventResponse, types$6_EventSummary as EventSummary, types$6_EventYear as EventYear, types$6_EventsPeopleResponse as EventsPeopleResponse, types$6_EventsPersonSummary as EventsPersonSummary, types$6_EventsResponse as EventsResponse, types$6_EventsSearchResponse as EventsSearchResponse, types$6_EventsSearchResult as EventsSearchResult, HijriDate$1 as HijriDate, MonthRef$1 as MonthRef, PersonEventsData$1 as PersonEventsData, PersonEventsResponse$1 as PersonEventsResponse, types$6_PersonRef as PersonRef };
}

/**
 * Pagination for ilm list endpoints: `?page=` (default 1) and
 * `?limit=` (default 50, max 200).
 */
declare class PaginationOptions {
    readonly page?: number | null;
    readonly limit?: number | null;
    constructor(params?: {
        page?: number | null;
        limit?: number | null;
    });
    toQuery(): QueryParams;
}

declare class CalendarDayRequest$1 {
    readonly month: number;
    readonly day: number;
    /**
     * @param month Hijri month number, 1–12.
     * @param day Hijri day of month, 1–30.
     */
    constructor(month: number, day: number);
    path(): string;
}

declare class CalendarMonthRequest$1 {
    readonly month: number;
    /** @param month Hijri month number, 1–12. */
    constructor(month: number);
    path(): string;
}

declare class CalendarTodayRequest$1 {
    readonly date: string | null;
    /** @param date Optional Gregorian date as `DD-MM-YYYY`; defaults to the server's UTC date. */
    constructor(date?: string | null);
    path(): string;
    toQuery(): QueryParams;
}

declare class EventRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class EventsRequest {
    readonly category: string | null;
    readonly options: PaginationOptions;
    /** @param category Optional `?category=` filter, e.g. `"birth"`. */
    constructor(options?: PaginationOptions, category?: string | null);
    path(): string;
    toQuery(): QueryParams;
}

declare class PeopleRequest$1 {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class PersonEventsRequest$1 {
    readonly slug: string;
    readonly options: PaginationOptions;
    constructor(slug: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class SearchRequest$4 {
    readonly query: string;
    readonly options: PaginationOptions;
    /** @param query The search term; matching is diacritic-folded. */
    constructor(query: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

type index$6_EventRequest = EventRequest;
declare const index$6_EventRequest: typeof EventRequest;
type index$6_EventsRequest = EventsRequest;
declare const index$6_EventsRequest: typeof EventsRequest;
type index$6_PaginationOptions = PaginationOptions;
declare const index$6_PaginationOptions: typeof PaginationOptions;
declare namespace index$6 {
  export { CalendarDayRequest$1 as CalendarDayRequest, CalendarMonthRequest$1 as CalendarMonthRequest, CalendarTodayRequest$1 as CalendarTodayRequest, index$6_EventRequest as EventRequest, index$6_EventsRequest as EventsRequest, index$6_PaginationOptions as PaginationOptions, PeopleRequest$1 as PeopleRequest, PersonEventsRequest$1 as PersonEventsRequest, SearchRequest$4 as SearchRequest };
}

declare class EventsClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://events.api.islamic.network/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): EventsClient;
    /** Async factory mirroring {@link EventsClient.create}. */
    static createAsync(options?: ClientOptions): Promise<EventsClient>;
    /** `GET /events` — all events (summaries), calendar order, paginated. */
    events(request: EventsRequest): Promise<EventsResponse>;
    /** `GET /events/{slug}` — the full event. */
    event(request: EventRequest): Promise<EventResponse>;
    /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
    calendarToday(request: CalendarTodayRequest$1): Promise<CalendarTodayResponse$1>;
    /** `GET /calendar/{month}` — events observed in a Hijri month. */
    calendarMonth(request: CalendarMonthRequest$1): Promise<CalendarMonthResponse>;
    /** `GET /calendar/{month}/{day}` — events observed on a Hijri day. */
    calendarDay(request: CalendarDayRequest$1): Promise<CalendarDayResponse>;
    /** `GET /people` — people referenced by events, with shared slugs. */
    people(request: PeopleRequest$1): Promise<EventsPeopleResponse>;
    /** `GET /people/{slug}/events` — events involving a person. */
    personEvents(request: PersonEventsRequest$1): Promise<PersonEventsResponse$1>;
    /** `GET /search?q=` — diacritic-folded search across titles, descriptions and sources. */
    search(request: SearchRequest$4): Promise<EventsSearchResponse>;
}

/**
 * Types for one.api.islamic.network — authenticated per-user saves/sync
 * across the islamic.network apps.
 *
 * A save is a REFERENCE to content served by an app's own API plus the
 * user's metadata — never a copy of the content. Apps render saves by
 * fetching the referenced items from their content APIs.
 *
 * Responses use the same `{ code, status, data }` envelope as the ilm
 * content APIs. The caller's identity is the Bearer token's `sub` claim;
 * it never appears in URLs, request bodies or responses.
 */

/**
 * The registry: which save types each app owns. Keys are the apps, values
 * the union of valid `type` path segments. Additive — new apps/types are
 * minor SDK bumps.
 */
interface SaveTypesByApp {
    /** Refs are `{surah}:{ayah}`, e.g. `2:255`. */
    quran: "ayah";
    /** Refs are slugs, e.g. `salat-al-tasbih`; `day` is a starred holy day. */
    pray: "salaat" | "salawaat" | "adhkaar" | "dua" | "day";
    /** Refs are numeric quote ids, e.g. `1234`. */
    quotes: "quote";
    /** Refs are person slugs, e.g. `hasan-al-basri`. */
    people: "person";
    /** Refs are story slugs, e.g. `one-thing-which-must-never-be-forgotten`. */
    stories: "story";
}
type OneApp = keyof SaveTypesByApp;
type SaveType = SaveTypesByApp[OneApp];
/**
 * The uniform, strictly-validated payload carried by every save. Unknown
 * fields are rejected by the API with a 400.
 */
interface SavePayload {
    /** Client-side save time in Unix milliseconds. */
    savedAt: number;
    /** Optional user note, max 2000 characters. */
    note?: string;
}
/** A saved item as returned by the API. Timestamps are ISO-8601 UTC. */
interface Save {
    app: OneApp;
    type: SaveType;
    ref: string;
    payload: SavePayload;
    createdAt: string;
    updatedAt: string;
}
/** One locally-held save submitted to `POST /{app}/saves/merge`. */
interface MergeItem<A extends OneApp = OneApp> {
    type: SaveTypesByApp[A];
    ref: string;
    payload: SavePayload;
}
/** The `data` of a successful `DELETE /{app}/saves/{type}/{ref}`. */
interface DeletedSave {
    app: OneApp;
    type: SaveType;
    ref: string;
    deleted: boolean;
}
/** List and merge responses: your saves for the app, newest first. */
type SavesResponse = Envelope<Save[]>;
/**
 * A single save, from `PUT /{app}/saves/{type}/{ref}` — `code` is 201 when
 * the save was created, 200 when an existing save's payload was replaced
 * (`createdAt` preserved).
 */
type SaveResponse = Envelope<Save>;
/** Deletion is idempotent: 200 whether or not the save existed. */
type DeleteSaveResponse = Envelope<DeletedSave>;

type types$5_DeleteSaveResponse = DeleteSaveResponse;
type types$5_DeletedSave = DeletedSave;
type types$5_MergeItem<A extends OneApp = OneApp> = MergeItem<A>;
type types$5_OneApp = OneApp;
type types$5_Save = Save;
type types$5_SavePayload = SavePayload;
type types$5_SaveResponse = SaveResponse;
type types$5_SaveType = SaveType;
type types$5_SaveTypesByApp = SaveTypesByApp;
type types$5_SavesResponse = SavesResponse;
declare namespace types$5 {
  export type { types$5_DeleteSaveResponse as DeleteSaveResponse, types$5_DeletedSave as DeletedSave, types$5_MergeItem as MergeItem, types$5_OneApp as OneApp, types$5_Save as Save, types$5_SavePayload as SavePayload, types$5_SaveResponse as SaveResponse, types$5_SaveType as SaveType, types$5_SaveTypesByApp as SaveTypesByApp, types$5_SavesResponse as SavesResponse };
}

declare class DeleteSaveRequest<A extends OneApp = OneApp> {
    readonly app: A;
    readonly type: SaveTypesByApp[A];
    readonly ref: string;
    /**
     * @param app  The app the saved item belongs to.
     * @param type The save type within that app.
     * @param ref  The item's reference. Deletion is idempotent.
     */
    constructor(app: A, type: SaveTypesByApp[A], ref: string);
    path(): string;
}

declare class ListSavesRequest<A extends OneApp = OneApp> {
    readonly app: A;
    readonly type?: SaveTypesByApp[A] | undefined;
    /**
     * @param app  The app whose saves to list.
     * @param type Optional filter to a single save type of that app.
     */
    constructor(app: A, type?: SaveTypesByApp[A] | undefined);
    path(): string;
    toQuery(): QueryParams;
}

declare class MergeSavesRequest<A extends OneApp = OneApp> {
    readonly app: A;
    readonly items: ReadonlyArray<MergeItem<A>>;
    /** The API validates merges all-or-nothing and caps them at 200 items. */
    static readonly MAX_ITEMS = 200;
    /**
     * @param app   The app whose saves are being merged.
     * @param items The locally-held saves. Items the server already holds are
     *              untouched (server wins); unknown items are created. Adopt
     *              the response as the authoritative list.
     */
    constructor(app: A, items: ReadonlyArray<MergeItem<A>>);
    path(): string;
    body(): ReadonlyArray<MergeItem<A>>;
}

declare class PutSaveRequest<A extends OneApp = OneApp> {
    readonly app: A;
    readonly type: SaveTypesByApp[A];
    readonly ref: string;
    readonly payload: SavePayload;
    /**
     * @param app     The app the saved item belongs to.
     * @param type    The save type within that app.
     * @param ref     The item's reference, e.g. `2:255` or `salat-al-tasbih`.
     *                Refs are registry-constrained to URL-safe characters and
     *                are sent verbatim.
     * @param payload `{ savedAt, note? }` — replaces any existing payload.
     */
    constructor(app: A, type: SaveTypesByApp[A], ref: string, payload: SavePayload);
    path(): string;
    body(): SavePayload;
}

type index$5_DeleteSaveRequest<A extends OneApp = OneApp> = DeleteSaveRequest<A>;
declare const index$5_DeleteSaveRequest: typeof DeleteSaveRequest;
type index$5_ListSavesRequest<A extends OneApp = OneApp> = ListSavesRequest<A>;
declare const index$5_ListSavesRequest: typeof ListSavesRequest;
type index$5_MergeSavesRequest<A extends OneApp = OneApp> = MergeSavesRequest<A>;
declare const index$5_MergeSavesRequest: typeof MergeSavesRequest;
type index$5_PutSaveRequest<A extends OneApp = OneApp> = PutSaveRequest<A>;
declare const index$5_PutSaveRequest: typeof PutSaveRequest;
declare namespace index$5 {
  export { index$5_DeleteSaveRequest as DeleteSaveRequest, index$5_ListSavesRequest as ListSavesRequest, index$5_MergeSavesRequest as MergeSavesRequest, index$5_PutSaveRequest as PutSaveRequest };
}

/**
 * Supplies the current Keycloak access token. Called before EVERY request,
 * so a provider backed by an OIDC library always sends a fresh token.
 */
type TokenProvider = () => string | Promise<string>;
interface OneClientOptions extends ClientOptions {
    /**
     * The Bearer token for `id.mamluk.net` (realm `mamluk`) — a raw access
     * token, or a provider called before every request. Every endpoint
     * requires one; the token's `sub` claim is whose saves you operate on.
     */
    token?: string | TokenProvider;
}
/**
 * Client for one.api.islamic.network — authenticated per-user saves/sync
 * across the islamic.network apps (quran, pray, quotes).
 *
 * Unlike the read-only content clients this one authenticates every call:
 * pass `token` to {@link OneClient.create}. A 401 means no token was sent;
 * an expired, malformed or invalidly-signed token answers 400; a 503 means
 * the saves store is temporarily unreachable — retry with backoff.
 */
declare class OneClient {
    private readonly http;
    private readonly token?;
    static readonly DEFAULT_BASE_URL = "https://one.api.islamic.network/v1";
    constructor(http: HttpClient, token?: (string | TokenProvider) | undefined);
    static create(options?: OneClientOptions): OneClient;
    /** Async factory mirroring {@link OneClient.create}. */
    static createAsync(options?: OneClientOptions): Promise<OneClient>;
    /** `GET /{app}/saves[?type=]` — your saves for the app, newest first. */
    saves<A extends OneApp>(request: ListSavesRequest<A>): Promise<SavesResponse>;
    /**
     * `PUT /{app}/saves/{type}/{ref}` — idempotent upsert. The envelope's
     * `code` is 201 when the save was created, 200 when its payload was
     * replaced (`createdAt` preserved).
     */
    save<A extends OneApp>(request: PutSaveRequest<A>): Promise<SaveResponse>;
    /** `DELETE /{app}/saves/{type}/{ref}` — idempotent; 200 either way. */
    unsave<A extends OneApp>(request: DeleteSaveRequest<A>): Promise<DeleteSaveResponse>;
    /**
     * `POST /{app}/saves/merge` — the sign-in sync: send your locally-held
     * saves (max 200, validated all-or-nothing); the server keeps what it
     * already holds (server wins) and creates the rest. Replace your local
     * store with the returned authoritative list.
     */
    merge<A extends OneApp>(request: MergeSavesRequest<A>): Promise<SavesResponse>;
    private bearer;
}

/**
 * The kind of person. The contract enum is additive — more values may be
 * introduced — so unknown strings remain assignable.
 */
type PersonKind = "prophet" | "wali" | "shaykh" | "family-of-the-prophet" | "companion" | "scholar" | "ruler" | "other" | (string & {});
/**
 * A `{ hijri, gregorian }` year pair (birth/death). Either calendar may be
 * omitted (pre-Hijra births have only `gregorian`; unknown years are absent).
 */
interface YearPair {
    hijri?: number;
    gregorian?: number;
}
/**
 * The person's imagery, a Directus asset served through `/assets/{id}` — a
 * photograph for recent figures, associated imagery otherwise; omitted
 * entirely when the CMS has none (most classical figures).
 */
interface PersonImage {
    id: string;
    url: string;
    /** Language-keyed alt text (a plain-string map like `name`); omitted when the CMS has none. */
    alt?: LocalizedText;
}
/**
 * Counts of what the ecosystem holds about a person, on list summaries —
 * derived from the sync-time aggregations. Keys are omitted at zero; the
 * whole block is omitted when the ecosystem has nothing.
 */
interface PersonTraces {
    events?: number;
    quotes?: number;
    stories?: number;
}
/** A person summary as returned by `/people` and embedded in sub-endpoints. */
interface PersonSummary {
    slug: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    /** The honoured byname — the spiritual station, never a military rank. */
    epithet?: LocalizedText;
    kind: PersonKind;
    image?: PersonImage;
    traces?: PersonTraces;
    url: string;
}
/** The Hijri anniversary an event is observed on. */
interface EventDate {
    month: number;
    day: number;
}
/** An event summary aggregated from the events domain. */
interface EventPreview {
    slug: string;
    title: LocalizedText;
    date: EventDate;
    year?: YearPair;
    url: string;
}
/** A quote's original utterance. */
interface QuoteOriginal$1 {
    language: string;
    text: string;
}
/** A quote summary aggregated from the quotes domain. */
interface QuotePreview {
    id: number;
    original: QuoteOriginal$1;
    /** Verbatim citation carried by the quote; omitted when the quotes domain has none. */
    source?: string;
    url: string;
}
/** A story about the person, aggregated from the stories domain; `url` points into the stories API. */
interface StoryRef {
    slug: string;
    title: LocalizedText;
    /** Publication date, `YYYY-MM-DD`. */
    published: string;
    url: string;
}
/** An aggregation block: count + a preview of up to 3 + the URL to the full list. */
interface AggregationBlock<T> {
    total: number;
    url: string;
    preview: T[];
}
/**
 * A studio-curated link to another registry person — teacher, student, kin,
 * line. Directional as stored; `note` is a plain-English relation
 * ("his shaykh", "his cousin"), omitted when blank.
 */
interface RelatedPerson {
    slug: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    kind: PersonKind;
    note?: string;
    url: string;
}
/**
 * `GET /people/{slug}` — the full person: biography plus what the ecosystem
 * knows about them. Aggregation blocks are omitted when the ecosystem has nothing.
 */
interface PersonDetail {
    id: string;
    slug: string;
    url: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    /** The honoured byname — the spiritual station, never a military rank. */
    epithet?: LocalizedText;
    kind: PersonKind;
    /** Where the person is known by, e.g. "Bisṭām, Khurāsān". Detail only. */
    place?: LocalizedText;
    image?: PersonImage;
    birth?: YearPair;
    death?: YearPair;
    biography?: ProseMap;
    events?: AggregationBlock<EventPreview>;
    quotes?: AggregationBlock<QuotePreview>;
    stories?: AggregationBlock<StoryRef>;
    /** Studio-curated links to others of the person's circle; omitted when empty. */
    related?: RelatedPerson[];
}
/** `GET /people/{slug}/events` — the person's full event list. */
interface PersonEventsData {
    person: PersonSummary;
    events: EventPreview[];
}
/** `GET /people/{slug}/quotes` — the person's full quote list. */
interface PersonQuotesData$1 {
    person: PersonSummary;
    quotes: QuotePreview[];
}
interface PersonEventsResponse extends Envelope<PersonEventsData> {
    meta: Meta;
}
interface PersonQuotesResponse$1 extends Envelope<PersonQuotesData$1> {
    meta: Meta;
}
/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
interface PeopleSearchResult {
    type: string;
    matched_in: string[];
    id: string;
    slug: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    kind: PersonKind;
    url: string;
}
type PeopleResponse = ListEnvelope<PersonSummary>;
type PersonResponse = Envelope<PersonDetail>;
type PeopleSearchResponse = SearchEnvelope<PeopleSearchResult>;

type types$4_AggregationBlock<T> = AggregationBlock<T>;
type types$4_EventDate = EventDate;
type types$4_EventPreview = EventPreview;
type types$4_PeopleResponse = PeopleResponse;
type types$4_PeopleSearchResponse = PeopleSearchResponse;
type types$4_PeopleSearchResult = PeopleSearchResult;
type types$4_PersonDetail = PersonDetail;
type types$4_PersonEventsData = PersonEventsData;
type types$4_PersonEventsResponse = PersonEventsResponse;
type types$4_PersonImage = PersonImage;
type types$4_PersonKind = PersonKind;
type types$4_PersonResponse = PersonResponse;
type types$4_PersonSummary = PersonSummary;
type types$4_PersonTraces = PersonTraces;
type types$4_QuotePreview = QuotePreview;
type types$4_RelatedPerson = RelatedPerson;
type types$4_StoryRef = StoryRef;
type types$4_YearPair = YearPair;
declare namespace types$4 {
  export type { types$4_AggregationBlock as AggregationBlock, types$4_EventDate as EventDate, types$4_EventPreview as EventPreview, types$4_PeopleResponse as PeopleResponse, types$4_PeopleSearchResponse as PeopleSearchResponse, types$4_PeopleSearchResult as PeopleSearchResult, types$4_PersonDetail as PersonDetail, types$4_PersonEventsData as PersonEventsData, types$4_PersonEventsResponse as PersonEventsResponse, types$4_PersonImage as PersonImage, types$4_PersonKind as PersonKind, PersonQuotesData$1 as PersonQuotesData, PersonQuotesResponse$1 as PersonQuotesResponse, types$4_PersonResponse as PersonResponse, types$4_PersonSummary as PersonSummary, types$4_PersonTraces as PersonTraces, QuoteOriginal$1 as QuoteOriginal, types$4_QuotePreview as QuotePreview, types$4_RelatedPerson as RelatedPerson, types$4_StoryRef as StoryRef, types$4_YearPair as YearPair };
}

declare class AssetRequest$1 {
    readonly id: string;
    /** @param id The immutable Directus asset id (uuid). */
    constructor(id: string);
    path(): string;
}

declare class PeopleRequest {
    readonly kind: string | null;
    readonly options: PaginationOptions;
    /** @param kind Optional `?kind=` filter, e.g. `"companion"`. */
    constructor(kind?: string | null, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class PersonEventsRequest {
    readonly slug: string;
    readonly options: PaginationOptions;
    constructor(slug: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class PersonQuotesRequest$1 {
    readonly slug: string;
    readonly options: PaginationOptions;
    constructor(slug: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class PersonRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class SearchRequest$3 {
    readonly query: string;
    readonly options: PaginationOptions;
    /** @param query The search term; matching is diacritic-folded. */
    constructor(query: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

type index$4_PaginationOptions = PaginationOptions;
declare const index$4_PaginationOptions: typeof PaginationOptions;
type index$4_PeopleRequest = PeopleRequest;
declare const index$4_PeopleRequest: typeof PeopleRequest;
type index$4_PersonEventsRequest = PersonEventsRequest;
declare const index$4_PersonEventsRequest: typeof PersonEventsRequest;
type index$4_PersonRequest = PersonRequest;
declare const index$4_PersonRequest: typeof PersonRequest;
declare namespace index$4 {
  export { AssetRequest$1 as AssetRequest, index$4_PaginationOptions as PaginationOptions, index$4_PeopleRequest as PeopleRequest, index$4_PersonEventsRequest as PersonEventsRequest, PersonQuotesRequest$1 as PersonQuotesRequest, index$4_PersonRequest as PersonRequest, SearchRequest$3 as SearchRequest };
}

declare class PeopleClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://people.api.islamic.network/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): PeopleClient;
    /** Async factory mirroring {@link PeopleClient.create}. */
    static createAsync(options?: ClientOptions): Promise<PeopleClient>;
    /** `GET /people` — the canonical registry (summaries), slug order; filter with `?kind=`. */
    people(request: PeopleRequest): Promise<PeopleResponse>;
    /** `GET /people/{slug}` — the full person: biography plus aggregated events and quotes. */
    person(request: PersonRequest): Promise<PersonResponse>;
    /** `GET /people/{slug}/events` — the person's full event list. */
    personEvents(request: PersonEventsRequest): Promise<PersonEventsResponse>;
    /** `GET /people/{slug}/quotes` — the person's full quote list. */
    personQuotes(request: PersonQuotesRequest$1): Promise<PersonQuotesResponse$1>;
    /** `GET /assets/{id}` — the person's imagery as binary image data. */
    asset(request: AssetRequest$1): Promise<BinaryResponse>;
    /** `GET /search?q=` — diacritic-folded search across names, honorifics and biographies. */
    search(request: SearchRequest$3): Promise<PeopleSearchResponse>;
}

/** Language-keyed highlight chips, e.g. `{ "en": ["4 Rakʿahs", …] }`. */
type Highlights = Record<string, string[]>;
/** A recommended time-of-day: stable machine `key` plus English display `label`. */
interface PrayerTime {
    key: string;
    label: string;
}
/** A Hijri month reference (no URL) embedded in day/salaat records. */
interface MonthRef {
    number: number;
    name: LocalizedText;
}
/** A Hijri month summary as returned by `/months`. */
interface MonthSummary {
    number: number;
    name: LocalizedText;
    url: string;
}
/** A day record linked from a month detail. */
interface MonthDayRef {
    number: number;
    slug: string;
    name: LocalizedText;
    url: string;
}
/** A prayer summary embedded in a month detail. */
interface MonthSalaat {
    id: string;
    slug: string;
    name: LocalizedText;
    highlights?: Highlights;
    note?: string;
    url: string;
}
/** `GET /calendar/{month}` — month detail with its day records and prayers. */
interface MonthDetail {
    number: number;
    name: LocalizedText;
    url: string;
    description?: ProseMap;
    days: MonthDayRef[];
    /** Days fixed by a weekday rule that fall in this month. */
    observances?: MonthObservance[];
    salaats: MonthSalaat[];
    salawaats: MonthRecitation[];
    adhkaars: MonthRecitation[];
    duas: MonthRecitation[];
}
/** A recitation recommended in a month (derived from the recitation→month link). */
interface MonthRecitation {
    id: string;
    slug: string;
    name: LocalizedText;
    note?: string;
    url: string;
}
/** A day summary as returned by `/days`. */
interface DaySummary {
    id: string;
    number: number;
    slug: string;
    month: MonthRef;
    name: LocalizedText;
    url: string;
}
/** An event observed on a day; `url` appears when it is a first-class events-API record. */
interface DayEvent {
    title: LocalizedText;
    url?: string;
}
/** A prayer summary embedded in a day record, with its note and recommended times. */
interface DaySalaat {
    id: string;
    slug: string;
    url: string;
    name: LocalizedText;
    highlights?: Highlights;
    note?: string;
    times?: PrayerTime[];
}
/** A full recitation (ṣalawāt / dhikr / duʿā) embedded in a day record. */
interface DayRecitation {
    id: string;
    slug: string;
    url: string;
    name: LocalizedText;
    formula: string;
    translations?: LocalizedText;
    source?: string;
}
/**
 * `GET /calendar/{month}/{day}` — the full day. Every valid Hijri date
 * resolves: a date with no authored day record serves the unnamed variant,
 * where `id`/`slug`/`name` and the editorial prose are absent, the
 * date-matched events are present, and the devotional lists are empty.
 */
interface DayDetail {
    /** Authored day records only. */
    id?: string;
    /** Authored day records only. */
    slug?: string;
    url: string;
    number: number;
    month: MonthSummary;
    /** Authored day records only. */
    name?: LocalizedText;
    description?: ProseMap;
    events?: DayEvent[];
    what_to_do?: ProseMap;
    salaats: DaySalaat[];
    salawaats: DayRecitation[];
    adhkaars: DayRecitation[];
    duas: DayRecitation[];
}
interface HijriDate {
    year: number;
    month: number;
    day: number;
}
interface CalendarDate {
    gregorian: string;
    hijri: HijriDate;
}
/** The next upcoming day record, as embedded in `/calendar/today`. */
interface UpcomingDay {
    number: number;
    slug: string;
    month: MonthRef;
    name: LocalizedText;
    url: string;
}
/** `GET /calendar/today` — Gregorian → Hijri resolver with the day record (or null). */
interface CalendarToday {
    date: CalendarDate;
    month: MonthSummary;
    day: DayDetail | null;
    next: UpcomingDay | null;
}
/** A day reference on a salaat summary. */
interface SalaatDayRef {
    month: number;
    day: number;
    name: LocalizedText;
}
/** A prayer summary as returned by `/salaats`. */
interface SalaatSummary {
    id: string;
    slug: string;
    name: LocalizedText;
    highlights?: Highlights;
    months: MonthRef[];
    days: SalaatDayRef[];
    url: string;
}
/** A month link on a salaat detail, with the note explaining the recommendation. */
interface SalaatMonth extends MonthRef {
    note?: string;
    url: string;
}
/** A day link on a salaat detail, with note and recommended times. */
interface SalaatDay {
    month: number;
    day: number;
    slug: string;
    name: LocalizedText;
    note?: string;
    times?: PrayerTime[];
    url: string;
}
/** `GET /salaats/{slug}` — the full prayer record. */
interface SalaatDetail {
    id: string;
    slug: string;
    url: string;
    name: LocalizedText;
    highlights?: Highlights;
    description?: ProseMap;
    method?: ProseMap;
    months: SalaatMonth[];
    days: SalaatDay[];
}
/** A recitation summary (`/salawaats`, `/adhkaars`, `/duas`) — keeps `formula` so lists render alone. */
interface RecitationSummary {
    id: string;
    slug: string;
    name: LocalizedText;
    formula: string;
    url: string;
}
/** A day this recitation is connected to. */
interface RecitationDayRef {
    month: number;
    day: number;
    slug: string;
    name: LocalizedText;
    url: string;
}
/** A full recitation record (`/salawaats/{slug}`, `/adhkaars/{slug}`, `/duas/{slug}`). */
interface RecitationDetail {
    id: string;
    slug: string;
    url: string;
    name: LocalizedText;
    formula: string;
    translations?: LocalizedText;
    /** Optional background/context, present only when authored in the CMS. */
    description?: ProseMap;
    source?: string;
    /** Months this recitation is linked to (same shape as a salaat's months). */
    months: RecitationMonth[];
    days?: RecitationDayRef[];
}
/** A month link on a recitation detail, with the junction note. */
interface RecitationMonth extends MonthRef {
    note?: string;
    url: string;
}
/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
/**
 * Where an observance falls: the first or last given weekday of its month.
 * Resolve it against the Hijri calendar you use, so its method and any day
 * shift apply.
 */
interface ObservanceRule {
    position: "first" | "last";
    weekday: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
}
/** `night`: kept the evening before the day the rule finds. `day`: kept on that day. */
type Observed = "night" | "day";
/** An observance as embedded in a month detail. */
interface MonthObservance {
    slug: string;
    observed: Observed;
    rule: ObservanceRule;
    name: LocalizedText;
    url: string;
}
/** An observance summary as returned by `/observances`. */
interface ObservanceSummary extends MonthObservance {
    id: string;
    month: {
        number: number;
        name: LocalizedText;
    };
}
/** A full observance (`/observances/{slug}`); recitations expand like a day's. */
interface ObservanceDetail extends Omit<ObservanceSummary, "month"> {
    month: MonthSummary;
    timing?: LocalizedText;
    description?: ProseMap;
    what_to_do?: ProseMap;
    what_to_recite?: ProseMap;
    salaats: DaySalaat[];
    salawaats: DayRecitation[];
    adhkaars: DayRecitation[];
    duas: DayRecitation[];
}
interface PraySearchResult {
    /** month, day, observance, salaat, salawaat, adhkaar or dua. */
    type: string;
    matched_in: string[];
    id: string;
    slug: string;
    name: LocalizedText;
    highlights?: Highlights;
    /** Days and observances. */
    month?: {
        number: number;
        name: LocalizedText;
    };
    url: string;
}
type MonthsResponse = Envelope<MonthSummary[]>;
type MonthResponse = Envelope<MonthDetail>;
type CalendarTodayResponse = Envelope<CalendarToday>;
type DayResponse = Envelope<DayDetail>;
type DaysResponse = ListEnvelope<DaySummary>;
type ObservancesResponse = ListEnvelope<ObservanceSummary>;
type ObservanceResponse = Envelope<ObservanceDetail>;
type SalaatsResponse = ListEnvelope<SalaatSummary>;
type SalaatResponse = Envelope<SalaatDetail>;
type RecitationsResponse = ListEnvelope<RecitationSummary>;
type RecitationResponse = Envelope<RecitationDetail>;
type PraySearchResponse = SearchEnvelope<PraySearchResult>;

type types$3_CalendarDate = CalendarDate;
type types$3_CalendarToday = CalendarToday;
type types$3_CalendarTodayResponse = CalendarTodayResponse;
type types$3_DayDetail = DayDetail;
type types$3_DayEvent = DayEvent;
type types$3_DayRecitation = DayRecitation;
type types$3_DayResponse = DayResponse;
type types$3_DaySalaat = DaySalaat;
type types$3_DaySummary = DaySummary;
type types$3_DaysResponse = DaysResponse;
type types$3_Highlights = Highlights;
type types$3_HijriDate = HijriDate;
type types$3_MonthDayRef = MonthDayRef;
type types$3_MonthDetail = MonthDetail;
type types$3_MonthObservance = MonthObservance;
type types$3_MonthRecitation = MonthRecitation;
type types$3_MonthRef = MonthRef;
type types$3_MonthResponse = MonthResponse;
type types$3_MonthSalaat = MonthSalaat;
type types$3_MonthSummary = MonthSummary;
type types$3_MonthsResponse = MonthsResponse;
type types$3_ObservanceDetail = ObservanceDetail;
type types$3_ObservanceResponse = ObservanceResponse;
type types$3_ObservanceRule = ObservanceRule;
type types$3_ObservanceSummary = ObservanceSummary;
type types$3_ObservancesResponse = ObservancesResponse;
type types$3_Observed = Observed;
type types$3_PraySearchResponse = PraySearchResponse;
type types$3_PraySearchResult = PraySearchResult;
type types$3_PrayerTime = PrayerTime;
type types$3_RecitationDayRef = RecitationDayRef;
type types$3_RecitationDetail = RecitationDetail;
type types$3_RecitationMonth = RecitationMonth;
type types$3_RecitationResponse = RecitationResponse;
type types$3_RecitationSummary = RecitationSummary;
type types$3_RecitationsResponse = RecitationsResponse;
type types$3_SalaatDay = SalaatDay;
type types$3_SalaatDayRef = SalaatDayRef;
type types$3_SalaatDetail = SalaatDetail;
type types$3_SalaatMonth = SalaatMonth;
type types$3_SalaatResponse = SalaatResponse;
type types$3_SalaatSummary = SalaatSummary;
type types$3_SalaatsResponse = SalaatsResponse;
type types$3_UpcomingDay = UpcomingDay;
declare namespace types$3 {
  export type { types$3_CalendarDate as CalendarDate, types$3_CalendarToday as CalendarToday, types$3_CalendarTodayResponse as CalendarTodayResponse, types$3_DayDetail as DayDetail, types$3_DayEvent as DayEvent, types$3_DayRecitation as DayRecitation, types$3_DayResponse as DayResponse, types$3_DaySalaat as DaySalaat, types$3_DaySummary as DaySummary, types$3_DaysResponse as DaysResponse, types$3_Highlights as Highlights, types$3_HijriDate as HijriDate, types$3_MonthDayRef as MonthDayRef, types$3_MonthDetail as MonthDetail, types$3_MonthObservance as MonthObservance, types$3_MonthRecitation as MonthRecitation, types$3_MonthRef as MonthRef, types$3_MonthResponse as MonthResponse, types$3_MonthSalaat as MonthSalaat, types$3_MonthSummary as MonthSummary, types$3_MonthsResponse as MonthsResponse, types$3_ObservanceDetail as ObservanceDetail, types$3_ObservanceResponse as ObservanceResponse, types$3_ObservanceRule as ObservanceRule, types$3_ObservanceSummary as ObservanceSummary, types$3_ObservancesResponse as ObservancesResponse, types$3_Observed as Observed, types$3_PraySearchResponse as PraySearchResponse, types$3_PraySearchResult as PraySearchResult, types$3_PrayerTime as PrayerTime, types$3_RecitationDayRef as RecitationDayRef, types$3_RecitationDetail as RecitationDetail, types$3_RecitationMonth as RecitationMonth, types$3_RecitationResponse as RecitationResponse, types$3_RecitationSummary as RecitationSummary, types$3_RecitationsResponse as RecitationsResponse, types$3_SalaatDay as SalaatDay, types$3_SalaatDayRef as SalaatDayRef, types$3_SalaatDetail as SalaatDetail, types$3_SalaatMonth as SalaatMonth, types$3_SalaatResponse as SalaatResponse, types$3_SalaatSummary as SalaatSummary, types$3_SalaatsResponse as SalaatsResponse, types$3_UpcomingDay as UpcomingDay };
}

declare class AdhkaarRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class AdhkaarsRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class CalendarDayRequest {
    readonly month: number;
    readonly day: number;
    /**
     * @param month Hijri month number, 1–12.
     * @param day Hijri day of month, 1–30.
     */
    constructor(month: number, day: number);
    path(): string;
}

declare class CalendarMonthRequest {
    readonly month: number;
    /** @param month Hijri month number, 1–12. */
    constructor(month: number);
    path(): string;
}

declare class CalendarTodayRequest {
    readonly date: string | null;
    /** @param date Optional Gregorian date as `DD-MM-YYYY`; defaults to the server date. */
    constructor(date?: string | null);
    path(): string;
    toQuery(): QueryParams;
}

declare class DaysRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class DuaRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class DuasRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class MonthsRequest {
    path(): string;
}

declare class ObservanceRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class ObservancesRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class SalaatRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class SalaatsRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class SalawaatRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class SalawaatsRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class SearchRequest$2 {
    readonly query: string;
    readonly type: string | null;
    readonly options: PaginationOptions;
    /**
     * @param query The search term; matching is diacritic-folded.
     * @param options Pagination.
     * @param type Optional comma-separated collection filter, e.g. `"salaats,adhkaars"`.
     */
    constructor(query: string, options?: PaginationOptions, type?: string | null);
    path(): string;
    toQuery(): QueryParams;
}

type index$3_AdhkaarRequest = AdhkaarRequest;
declare const index$3_AdhkaarRequest: typeof AdhkaarRequest;
type index$3_AdhkaarsRequest = AdhkaarsRequest;
declare const index$3_AdhkaarsRequest: typeof AdhkaarsRequest;
type index$3_CalendarDayRequest = CalendarDayRequest;
declare const index$3_CalendarDayRequest: typeof CalendarDayRequest;
type index$3_CalendarMonthRequest = CalendarMonthRequest;
declare const index$3_CalendarMonthRequest: typeof CalendarMonthRequest;
type index$3_CalendarTodayRequest = CalendarTodayRequest;
declare const index$3_CalendarTodayRequest: typeof CalendarTodayRequest;
type index$3_DaysRequest = DaysRequest;
declare const index$3_DaysRequest: typeof DaysRequest;
type index$3_DuaRequest = DuaRequest;
declare const index$3_DuaRequest: typeof DuaRequest;
type index$3_DuasRequest = DuasRequest;
declare const index$3_DuasRequest: typeof DuasRequest;
type index$3_MonthsRequest = MonthsRequest;
declare const index$3_MonthsRequest: typeof MonthsRequest;
type index$3_ObservanceRequest = ObservanceRequest;
declare const index$3_ObservanceRequest: typeof ObservanceRequest;
type index$3_ObservancesRequest = ObservancesRequest;
declare const index$3_ObservancesRequest: typeof ObservancesRequest;
type index$3_PaginationOptions = PaginationOptions;
declare const index$3_PaginationOptions: typeof PaginationOptions;
type index$3_SalaatRequest = SalaatRequest;
declare const index$3_SalaatRequest: typeof SalaatRequest;
type index$3_SalaatsRequest = SalaatsRequest;
declare const index$3_SalaatsRequest: typeof SalaatsRequest;
type index$3_SalawaatRequest = SalawaatRequest;
declare const index$3_SalawaatRequest: typeof SalawaatRequest;
type index$3_SalawaatsRequest = SalawaatsRequest;
declare const index$3_SalawaatsRequest: typeof SalawaatsRequest;
declare namespace index$3 {
  export { index$3_AdhkaarRequest as AdhkaarRequest, index$3_AdhkaarsRequest as AdhkaarsRequest, index$3_CalendarDayRequest as CalendarDayRequest, index$3_CalendarMonthRequest as CalendarMonthRequest, index$3_CalendarTodayRequest as CalendarTodayRequest, index$3_DaysRequest as DaysRequest, index$3_DuaRequest as DuaRequest, index$3_DuasRequest as DuasRequest, index$3_MonthsRequest as MonthsRequest, index$3_ObservanceRequest as ObservanceRequest, index$3_ObservancesRequest as ObservancesRequest, index$3_PaginationOptions as PaginationOptions, index$3_SalaatRequest as SalaatRequest, index$3_SalaatsRequest as SalaatsRequest, index$3_SalawaatRequest as SalawaatRequest, index$3_SalawaatsRequest as SalawaatsRequest, SearchRequest$2 as SearchRequest };
}

declare class PrayClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://pray.api.islamic.network/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): PrayClient;
    /** Async factory mirroring {@link PrayClient.create}. */
    static createAsync(options?: ClientOptions): Promise<PrayClient>;
    /** `GET /months` — all 12 Hijri months. */
    months(request: MonthsRequest): Promise<MonthsResponse>;
    /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
    calendarToday(request: CalendarTodayRequest): Promise<CalendarTodayResponse>;
    /** `GET /calendar/{month}` — month detail with its day records and prayers. */
    calendarMonth(request: CalendarMonthRequest): Promise<MonthResponse>;
    /** `GET /calendar/{month}/{day}` — the full day record. */
    calendarDay(request: CalendarDayRequest): Promise<DayResponse>;
    /** `GET /days` — all day records (summaries) in calendar order. */
    days(request: DaysRequest): Promise<DaysResponse>;
    /** `GET /observances` — days fixed by a weekday rule (the first Friday of Rajab), in calendar order. */
    observances(request: ObservancesRequest): Promise<ObservancesResponse>;
    /** `GET /observances/{slug}` — the full observance, its recitations expanded. */
    observance(request: ObservanceRequest): Promise<ObservanceResponse>;
    /** `GET /salaats` — prayer summaries. */
    salaats(request: SalaatsRequest): Promise<SalaatsResponse>;
    /** `GET /salaats/{slug}` — the full prayer record. */
    salaat(request: SalaatRequest): Promise<SalaatResponse>;
    /** `GET /salawaats` — ṣalawāt summaries. */
    salawaats(request: SalawaatsRequest): Promise<RecitationsResponse>;
    /** `GET /salawaats/{slug}` — the full ṣalawāt record. */
    salawaat(request: SalawaatRequest): Promise<RecitationResponse>;
    /** `GET /adhkaars` — dhikr summaries. */
    adhkaars(request: AdhkaarsRequest): Promise<RecitationsResponse>;
    /** `GET /adhkaars/{slug}` — the full dhikr record. */
    adhkaar(request: AdhkaarRequest): Promise<RecitationResponse>;
    /** `GET /duas` — duʿā summaries. */
    duas(request: DuasRequest): Promise<RecitationsResponse>;
    /** `GET /duas/{slug}` — the full duʿā record. */
    dua(request: DuaRequest): Promise<RecitationResponse>;
    /** `GET /search?q=` — diacritic-folded search across names, formulas, translations and prose. */
    search(request: SearchRequest$2): Promise<PraySearchResponse>;
}

/** The quote as uttered or written — the source of every translation. */
interface QuoteOriginal {
    language: string;
    text: string;
}
/**
 * A translated rendition. `provenance` records how it was produced
 * (`claude-retranslation-from-en`, a translator credit, …) and is omitted
 * when unknown.
 */
interface QuoteTranslation {
    text: string;
    provenance?: string;
}
/** The embedded person summary from the shared people registry. */
interface QuoteAuthor {
    slug: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    kind: string;
    url: string;
}
/**
 * A quote. `author` is omitted for anonymous and scriptural quotes — the
 * verbatim citation always survives in `source`. `tags` are shared-taxonomy
 * topic slugs, omitted while a quote is untagged.
 */
interface Quote {
    id: number;
    url: string;
    original: QuoteOriginal;
    translations?: Record<string, QuoteTranslation>;
    author?: QuoteAuthor;
    tags?: string[];
    source: string;
}
/** A quote summary on `/people/{slug}/quotes`; the full renditions live at `/quotes/{id}`. */
interface QuoteSummary {
    id: number;
    original: QuoteOriginal;
    source: string;
    url: string;
}
/** The person block on `/people/{slug}/quotes`; `registry` is the canonical record. */
interface QuotesPersonRef {
    slug: string;
    name: LocalizedText;
    honorific?: LocalizedText;
    kind: string;
    registry: string;
}
/** `GET /people/{slug}/quotes` — a person's quotes. */
interface PersonQuotesData {
    person: QuotesPersonRef;
    quotes: QuoteSummary[];
}
interface PersonQuotesResponse extends Envelope<PersonQuotesData> {
    meta: Meta;
}
/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
interface QuotesSearchResult {
    type: string;
    matched_in: string[];
    id: number;
    original: QuoteOriginal;
    source: string;
    url: string;
}
type QuotesResponse = ListEnvelope<Quote>;
type QuoteResponse = Envelope<Quote>;
type QuotesSearchResponse = SearchEnvelope<QuotesSearchResult>;

type types$2_PersonQuotesData = PersonQuotesData;
type types$2_PersonQuotesResponse = PersonQuotesResponse;
type types$2_Quote = Quote;
type types$2_QuoteAuthor = QuoteAuthor;
type types$2_QuoteOriginal = QuoteOriginal;
type types$2_QuoteResponse = QuoteResponse;
type types$2_QuoteSummary = QuoteSummary;
type types$2_QuoteTranslation = QuoteTranslation;
type types$2_QuotesPersonRef = QuotesPersonRef;
type types$2_QuotesResponse = QuotesResponse;
type types$2_QuotesSearchResponse = QuotesSearchResponse;
type types$2_QuotesSearchResult = QuotesSearchResult;
declare namespace types$2 {
  export type { types$2_PersonQuotesData as PersonQuotesData, types$2_PersonQuotesResponse as PersonQuotesResponse, types$2_Quote as Quote, types$2_QuoteAuthor as QuoteAuthor, types$2_QuoteOriginal as QuoteOriginal, types$2_QuoteResponse as QuoteResponse, types$2_QuoteSummary as QuoteSummary, types$2_QuoteTranslation as QuoteTranslation, types$2_QuotesPersonRef as QuotesPersonRef, types$2_QuotesResponse as QuotesResponse, types$2_QuotesSearchResponse as QuotesSearchResponse, types$2_QuotesSearchResult as QuotesSearchResult };
}

declare class PersonQuotesRequest {
    readonly slug: string;
    readonly options: PaginationOptions;
    constructor(slug: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

/**
 * Filters shared by `GET /quotes` and `GET /quotes/random`:
 * `?author=<slug>`, `?tag=<slug>`, `?lang=<code>` (only quotes having that
 * rendition), `?original=<code>`.
 */
declare class QuoteFilterOptions {
    readonly author: string | null;
    readonly tag: string | null;
    readonly lang: string | null;
    readonly original: string | null;
    constructor(params?: {
        author?: string | null;
        tag?: string | null;
        lang?: string | null;
        original?: string | null;
    });
    toQuery(): QueryParams;
}

declare class QuoteRequest {
    readonly id: number;
    /** @param id The public numeric quote id. */
    constructor(id: number);
    path(): string;
}

declare class QuotesRequest {
    readonly filters: QuoteFilterOptions;
    readonly options: PaginationOptions;
    constructor(filters?: QuoteFilterOptions, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class RandomQuoteRequest {
    readonly filters: QuoteFilterOptions;
    constructor(filters?: QuoteFilterOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class SearchRequest$1 {
    readonly query: string;
    readonly options: PaginationOptions;
    /** @param query The search term; matching is diacritic-folded. */
    constructor(query: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

type index$2_PaginationOptions = PaginationOptions;
declare const index$2_PaginationOptions: typeof PaginationOptions;
type index$2_PersonQuotesRequest = PersonQuotesRequest;
declare const index$2_PersonQuotesRequest: typeof PersonQuotesRequest;
type index$2_QuoteFilterOptions = QuoteFilterOptions;
declare const index$2_QuoteFilterOptions: typeof QuoteFilterOptions;
type index$2_QuoteRequest = QuoteRequest;
declare const index$2_QuoteRequest: typeof QuoteRequest;
type index$2_QuotesRequest = QuotesRequest;
declare const index$2_QuotesRequest: typeof QuotesRequest;
type index$2_RandomQuoteRequest = RandomQuoteRequest;
declare const index$2_RandomQuoteRequest: typeof RandomQuoteRequest;
declare namespace index$2 {
  export { index$2_PaginationOptions as PaginationOptions, index$2_PersonQuotesRequest as PersonQuotesRequest, index$2_QuoteFilterOptions as QuoteFilterOptions, index$2_QuoteRequest as QuoteRequest, index$2_QuotesRequest as QuotesRequest, index$2_RandomQuoteRequest as RandomQuoteRequest, SearchRequest$1 as SearchRequest };
}

declare class QuotesClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://quotes.api.islamic.network/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): QuotesClient;
    /** Async factory mirroring {@link QuotesClient.create}. */
    static createAsync(options?: ClientOptions): Promise<QuotesClient>;
    /** `GET /quotes` — paginated list, full entries; filters via {@link QuotesRequest}. */
    quotes(request: QuotesRequest): Promise<QuotesResponse>;
    /** `GET /quotes/{id}` — a single quote by its public numeric id. */
    quote(request: QuoteRequest): Promise<QuoteResponse>;
    /** `GET /quotes/random` — one random quote; accepts the same filters as the list. */
    random(request: RandomQuoteRequest): Promise<QuoteResponse>;
    /** `GET /people/{slug}/quotes` — a person's quotes. */
    personQuotes(request: PersonQuotesRequest): Promise<PersonQuotesResponse>;
    /** `GET /search?q=` — diacritic-folded search across original text, translations, source and tags. */
    search(request: SearchRequest$1): Promise<QuotesSearchResponse>;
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

type types$1_MonthSermons = MonthSermons;
type types$1_Sermon = Sermon;
type types$1_SermonDate = SermonDate;
type types$1_SermonDatePart = SermonDatePart;
type types$1_SermonEdition = SermonEdition;
type types$1_SermonLanguage = SermonLanguage;
type types$1_SermonSource = SermonSource;
declare namespace types$1 {
  export type { types$1_MonthSermons as MonthSermons, types$1_Sermon as Sermon, types$1_SermonDate as SermonDate, types$1_SermonDatePart as SermonDatePart, types$1_SermonEdition as SermonEdition, types$1_SermonLanguage as SermonLanguage, types$1_SermonSource as SermonSource };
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

type index$1_LanguagesRequest = LanguagesRequest;
declare const index$1_LanguagesRequest: typeof LanguagesRequest;
type index$1_MonthSermonsRequest = MonthSermonsRequest;
declare const index$1_MonthSermonsRequest: typeof MonthSermonsRequest;
type index$1_SermonType = SermonType;
declare const index$1_SermonType: typeof SermonType;
type index$1_SourcesRequest = SourcesRequest;
declare const index$1_SourcesRequest: typeof SourcesRequest;
type index$1_YearSermonsRequest = YearSermonsRequest;
declare const index$1_YearSermonsRequest: typeof YearSermonsRequest;
declare namespace index$1 {
  export { index$1_LanguagesRequest as LanguagesRequest, index$1_MonthSermonsRequest as MonthSermonsRequest, index$1_SermonType as SermonType, index$1_SourcesRequest as SourcesRequest, index$1_YearSermonsRequest as YearSermonsRequest };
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

/** The story's artwork, a Directus asset served through `/assets/{id}`. */
interface StoryImage {
    id: string;
    url: string;
    /** Language-keyed alt text (a plain-string map like `title`); omitted when the CMS has none. */
    alt?: LocalizedText;
}
/** An embedded person summary from the shared registry. */
interface StoryPerson {
    slug: string;
    name: LocalizedText;
    url: string;
}
/**
 * A story summary as returned by `/stories` (no body), newest first.
 * `tags` are shared-taxonomy topic slugs; people are registry links, never tags.
 */
interface StorySummary {
    slug: string;
    url: string;
    /** Publication date, `YYYY-MM-DD`. */
    published: string;
    title: LocalizedText;
    description?: LocalizedText;
    image?: StoryImage;
    tags?: string[];
    source?: string;
    people?: StoryPerson[];
}
/** `GET /stories/{slug}` — the full story with body. */
interface StoryDetail extends StorySummary {
    body: ProseMap;
}
/** A topic tag with its story count; `url` is this API's filtered story list. */
interface StoryTag {
    slug: string;
    name: string;
    stories: number;
    url: string;
}
/** A `/search?q=` hit; `matched_in` lists the language-keyed paths that matched. */
interface StoriesSearchResult {
    type: string;
    matched_in: string[];
    slug: string;
    title: LocalizedText;
    published: string;
    url: string;
}
type StoriesResponse = ListEnvelope<StorySummary>;
type StoryResponse = Envelope<StoryDetail>;
type TagsResponse = ListEnvelope<StoryTag>;
type StoriesSearchResponse = SearchEnvelope<StoriesSearchResult>;

type types_StoriesResponse = StoriesResponse;
type types_StoriesSearchResponse = StoriesSearchResponse;
type types_StoriesSearchResult = StoriesSearchResult;
type types_StoryDetail = StoryDetail;
type types_StoryImage = StoryImage;
type types_StoryPerson = StoryPerson;
type types_StoryResponse = StoryResponse;
type types_StorySummary = StorySummary;
type types_StoryTag = StoryTag;
type types_TagsResponse = TagsResponse;
declare namespace types {
  export type { types_StoriesResponse as StoriesResponse, types_StoriesSearchResponse as StoriesSearchResponse, types_StoriesSearchResult as StoriesSearchResult, types_StoryDetail as StoryDetail, types_StoryImage as StoryImage, types_StoryPerson as StoryPerson, types_StoryResponse as StoryResponse, types_StorySummary as StorySummary, types_StoryTag as StoryTag, types_TagsResponse as TagsResponse };
}

declare class AssetRequest {
    readonly id: string;
    /** @param id The immutable Directus asset id (uuid). */
    constructor(id: string);
    path(): string;
}

declare class SearchRequest {
    readonly query: string;
    readonly options: PaginationOptions;
    /** @param query The search term; matching is diacritic-folded. */
    constructor(query: string, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class StoriesRequest {
    readonly tag: string | null;
    readonly person: string | null;
    readonly options: PaginationOptions;
    /**
     * @param filters Optional `?tag=<slug>` and `?person=<slug>` filters.
     * @param options Pagination.
     */
    constructor(filters?: {
        tag?: string | null;
        person?: string | null;
    }, options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

declare class StoryRequest {
    readonly slug: string;
    constructor(slug: string);
    path(): string;
}

declare class TagsRequest {
    readonly options: PaginationOptions;
    constructor(options?: PaginationOptions);
    path(): string;
    toQuery(): QueryParams;
}

type index_AssetRequest = AssetRequest;
declare const index_AssetRequest: typeof AssetRequest;
type index_PaginationOptions = PaginationOptions;
declare const index_PaginationOptions: typeof PaginationOptions;
type index_SearchRequest = SearchRequest;
declare const index_SearchRequest: typeof SearchRequest;
type index_StoriesRequest = StoriesRequest;
declare const index_StoriesRequest: typeof StoriesRequest;
type index_StoryRequest = StoryRequest;
declare const index_StoryRequest: typeof StoryRequest;
type index_TagsRequest = TagsRequest;
declare const index_TagsRequest: typeof TagsRequest;
declare namespace index {
  export { index_AssetRequest as AssetRequest, index_PaginationOptions as PaginationOptions, index_SearchRequest as SearchRequest, index_StoriesRequest as StoriesRequest, index_StoryRequest as StoryRequest, index_TagsRequest as TagsRequest };
}

declare class StoriesClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://stories.api.islamic.network/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): StoriesClient;
    /** Async factory mirroring {@link StoriesClient.create}. */
    static createAsync(options?: ClientOptions): Promise<StoriesClient>;
    /** `GET /stories` — paginated summaries (no body), newest first; filter with `?tag=` / `?person=`. */
    stories(request: StoriesRequest): Promise<StoriesResponse>;
    /** `GET /stories/{slug}` — the full story with body. */
    story(request: StoryRequest): Promise<StoryResponse>;
    /** `GET /tags` — the topic tags used by stories, with counts. */
    tags(request: TagsRequest): Promise<TagsResponse>;
    /** `GET /assets/{id}` — the story artwork as binary image data. */
    asset(request: AssetRequest): Promise<BinaryResponse>;
    /** `GET /search?q=` — diacritic-folded search across titles, descriptions, bodies, sources and tags. */
    search(request: SearchRequest): Promise<StoriesSearchResponse>;
}

export { AlAdhanClient, enums$1 as AlAdhanEnums, index$9 as AlAdhanRequests, types$a as AlAdhanTypes, AlQuranClient, enums as AlQuranEnums, index$8 as AlQuranRequests, types$9 as AlQuranTypes, type ApiError, ApiException, type BinaryResponse, BoycottIsraeliClient, index$7 as BoycottIsraeliRequests, types$8 as BoycottIsraeliTypes, type ClientOptions, EventsClient, index$6 as EventsRequests, types$6 as EventsTypes, types$7 as IlmTypes, OneClient, type OneClientOptions, index$5 as OneRequests, types$5 as OneTypes, PeopleClient, index$4 as PeopleRequests, types$4 as PeopleTypes, PrayClient, index$3 as PrayRequests, types$3 as PrayTypes, QuotesClient, index$2 as QuotesRequests, types$2 as QuotesTypes, SermonsClient, index$1 as SermonsRequests, types$1 as SermonsTypes, StoriesClient, index as StoriesRequests, types as StoriesTypes, type TokenProvider };
