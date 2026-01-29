type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
type QueryValue = string | number | boolean;
type QueryParams = Record<string, QueryValue | null | undefined>;
interface ApiError {
    code: number;
    status: string;
    data: string | Record<string, unknown> | null;
}
declare class ApiException extends Error {
    readonly statusCode: number;
    readonly error: ApiError | null;
    constructor(message: string, statusCode: number, error?: ApiError | null);
    static fromResponse(response: Response): Promise<ApiException>;
}
interface BinaryResponse {
    contentType: string;
    body: Uint8Array;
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

type types$1_AsmaAlHusnaListResponse = AsmaAlHusnaListResponse;
type types$1_AsmaAlHusnaName = AsmaAlHusnaName;
type types$1_AsmaAlHusnaTranslation = AsmaAlHusnaTranslation;
type types$1_DateDesignation = DateDesignation;
type types$1_GeoLocation = GeoLocation;
type types$1_GregorianDate = GregorianDate;
type types$1_HijriCalendarDate = HijriCalendarDate;
type types$1_HijriCalendarListResponse = HijriCalendarListResponse;
type types$1_HijriCalendarSingleResponse = HijriCalendarSingleResponse;
type types$1_HijriDate = HijriDate;
type types$1_HijriHolidayListResponse = HijriHolidayListResponse;
type types$1_HijriNumericResponse = HijriNumericResponse;
type types$1_IslamicCalendarMethod = IslamicCalendarMethod;
type types$1_IslamicCalendarMethodsResponse = IslamicCalendarMethodsResponse;
type types$1_IslamicMonth = IslamicMonth;
type types$1_IslamicMonthsResponse = IslamicMonthsResponse;
type types$1_Month = Month;
type types$1_NextPrayerData = NextPrayerData;
type types$1_NextPrayerResponse = NextPrayerResponse;
type types$1_PrayerCalendarEntry = PrayerCalendarEntry;
type types$1_PrayerCalendarMonthResponse = PrayerCalendarMonthResponse;
type types$1_PrayerCalendarYearResponse = PrayerCalendarYearResponse;
type types$1_PrayerDate = PrayerDate;
type types$1_PrayerMeta = PrayerMeta;
type types$1_PrayerMethod = PrayerMethod;
type types$1_PrayerMethodDefinition = PrayerMethodDefinition;
type types$1_PrayerMethodsResponse = PrayerMethodsResponse;
type types$1_PrayerOffset = PrayerOffset;
type types$1_PrayerTimesData = PrayerTimesData;
type types$1_PrayerTimesResponse = PrayerTimesResponse;
type types$1_PrayerTimings = PrayerTimings;
type types$1_QiblaDirection = QiblaDirection;
type types$1_QiblaDirectionResponse = QiblaDirectionResponse;
type types$1_SpecialDay = SpecialDay;
type types$1_SpecialDaysResponse = SpecialDaysResponse;
type types$1_Weekday = Weekday;
declare namespace types$1 {
  export type { types$1_AsmaAlHusnaListResponse as AsmaAlHusnaListResponse, types$1_AsmaAlHusnaName as AsmaAlHusnaName, types$1_AsmaAlHusnaTranslation as AsmaAlHusnaTranslation, types$1_DateDesignation as DateDesignation, types$1_GeoLocation as GeoLocation, types$1_GregorianDate as GregorianDate, types$1_HijriCalendarDate as HijriCalendarDate, types$1_HijriCalendarListResponse as HijriCalendarListResponse, types$1_HijriCalendarSingleResponse as HijriCalendarSingleResponse, types$1_HijriDate as HijriDate, types$1_HijriHolidayListResponse as HijriHolidayListResponse, types$1_HijriNumericResponse as HijriNumericResponse, types$1_IslamicCalendarMethod as IslamicCalendarMethod, types$1_IslamicCalendarMethodsResponse as IslamicCalendarMethodsResponse, types$1_IslamicMonth as IslamicMonth, types$1_IslamicMonthsResponse as IslamicMonthsResponse, types$1_Month as Month, types$1_NextPrayerData as NextPrayerData, types$1_NextPrayerResponse as NextPrayerResponse, types$1_PrayerCalendarEntry as PrayerCalendarEntry, types$1_PrayerCalendarMonthResponse as PrayerCalendarMonthResponse, types$1_PrayerCalendarYearResponse as PrayerCalendarYearResponse, types$1_PrayerDate as PrayerDate, types$1_PrayerMeta as PrayerMeta, types$1_PrayerMethod as PrayerMethod, types$1_PrayerMethodDefinition as PrayerMethodDefinition, types$1_PrayerMethodsResponse as PrayerMethodsResponse, types$1_PrayerOffset as PrayerOffset, types$1_PrayerTimesData as PrayerTimesData, types$1_PrayerTimesResponse as PrayerTimesResponse, types$1_PrayerTimings as PrayerTimings, types$1_QiblaDirection as QiblaDirection, types$1_QiblaDirectionResponse as QiblaDirectionResponse, types$1_SpecialDay as SpecialDay, types$1_SpecialDaysResponse as SpecialDaysResponse, types$1_Weekday as Weekday };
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
declare class NextPrayerByAddressRequest {
    readonly date: string;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(date: string, address: string, options?: PrayerTimesOptions);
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
declare class GregorianCalendarByAddressYearRequest {
    readonly year: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, address: string, options?: PrayerTimesOptions);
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
declare class HijriCalendarByAddressYearRequest {
    readonly year: number;
    readonly address: string;
    readonly options: PrayerTimesOptions;
    constructor(year: number, address: string, options?: PrayerTimesOptions);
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
declare class QiblaDirectionRequest {
    readonly latitude: number;
    readonly longitude: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(latitude: number, longitude: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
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
declare class GToHCalendarRequest {
    readonly month: number;
    readonly year: number;
    readonly options: CalendarOptions;
    constructor(month: number, year: number, options?: CalendarOptions);
    path(): string;
    toQuery(): QueryParams;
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
declare class GToHRequest {
    readonly date: string;
    readonly options: CalendarOptions;
    constructor(date: string, options?: CalendarOptions);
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
declare class NextHijriHolidayRequest {
    readonly options: CalendarOptions;
    constructor(options?: CalendarOptions);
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
declare class HijriHolidaysRequest {
    readonly day: number;
    readonly month: number;
    readonly acceptEncoding?: ContentEncoding$1 | null;
    constructor(day: number, month: number, acceptEncoding?: ContentEncoding$1 | null);
    path(): string;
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

type requests$1_AsmaAlHusnaAllRequest = AsmaAlHusnaAllRequest;
declare const requests$1_AsmaAlHusnaAllRequest: typeof AsmaAlHusnaAllRequest;
type requests$1_AsmaAlHusnaByNumberRequest = AsmaAlHusnaByNumberRequest;
declare const requests$1_AsmaAlHusnaByNumberRequest: typeof AsmaAlHusnaByNumberRequest;
type requests$1_CalendarByAddressDateRangeRequest = CalendarByAddressDateRangeRequest;
declare const requests$1_CalendarByAddressDateRangeRequest: typeof CalendarByAddressDateRangeRequest;
type requests$1_CalendarByCityDateRangeRequest = CalendarByCityDateRangeRequest;
declare const requests$1_CalendarByCityDateRangeRequest: typeof CalendarByCityDateRangeRequest;
type requests$1_CalendarByCoordinatesDateRangeRequest = CalendarByCoordinatesDateRangeRequest;
declare const requests$1_CalendarByCoordinatesDateRangeRequest: typeof CalendarByCoordinatesDateRangeRequest;
type requests$1_CalendarOptions = CalendarOptions;
declare const requests$1_CalendarOptions: typeof CalendarOptions;
type requests$1_DailyPrayerTimesByAddressRequest = DailyPrayerTimesByAddressRequest;
declare const requests$1_DailyPrayerTimesByAddressRequest: typeof DailyPrayerTimesByAddressRequest;
type requests$1_DailyPrayerTimesByCityRequest = DailyPrayerTimesByCityRequest;
declare const requests$1_DailyPrayerTimesByCityRequest: typeof DailyPrayerTimesByCityRequest;
type requests$1_DailyPrayerTimesByCoordinatesRequest = DailyPrayerTimesByCoordinatesRequest;
declare const requests$1_DailyPrayerTimesByCoordinatesRequest: typeof DailyPrayerTimesByCoordinatesRequest;
type requests$1_GToHCalendarRequest = GToHCalendarRequest;
declare const requests$1_GToHCalendarRequest: typeof GToHCalendarRequest;
type requests$1_GToHRequest = GToHRequest;
declare const requests$1_GToHRequest: typeof GToHRequest;
type requests$1_GregorianCalendarByAddressMonthRequest = GregorianCalendarByAddressMonthRequest;
declare const requests$1_GregorianCalendarByAddressMonthRequest: typeof GregorianCalendarByAddressMonthRequest;
type requests$1_GregorianCalendarByAddressYearRequest = GregorianCalendarByAddressYearRequest;
declare const requests$1_GregorianCalendarByAddressYearRequest: typeof GregorianCalendarByAddressYearRequest;
type requests$1_GregorianCalendarByCityMonthRequest = GregorianCalendarByCityMonthRequest;
declare const requests$1_GregorianCalendarByCityMonthRequest: typeof GregorianCalendarByCityMonthRequest;
type requests$1_GregorianCalendarByCityYearRequest = GregorianCalendarByCityYearRequest;
declare const requests$1_GregorianCalendarByCityYearRequest: typeof GregorianCalendarByCityYearRequest;
type requests$1_GregorianCalendarByCoordinatesMonthRequest = GregorianCalendarByCoordinatesMonthRequest;
declare const requests$1_GregorianCalendarByCoordinatesMonthRequest: typeof GregorianCalendarByCoordinatesMonthRequest;
type requests$1_GregorianCalendarByCoordinatesYearRequest = GregorianCalendarByCoordinatesYearRequest;
declare const requests$1_GregorianCalendarByCoordinatesYearRequest: typeof GregorianCalendarByCoordinatesYearRequest;
type requests$1_HToGCalendarRequest = HToGCalendarRequest;
declare const requests$1_HToGCalendarRequest: typeof HToGCalendarRequest;
type requests$1_HToGRequest = HToGRequest;
declare const requests$1_HToGRequest: typeof HToGRequest;
type requests$1_HijriCalendarByAddressMonthRequest = HijriCalendarByAddressMonthRequest;
declare const requests$1_HijriCalendarByAddressMonthRequest: typeof HijriCalendarByAddressMonthRequest;
type requests$1_HijriCalendarByAddressYearRequest = HijriCalendarByAddressYearRequest;
declare const requests$1_HijriCalendarByAddressYearRequest: typeof HijriCalendarByAddressYearRequest;
type requests$1_HijriCalendarByCityMonthRequest = HijriCalendarByCityMonthRequest;
declare const requests$1_HijriCalendarByCityMonthRequest: typeof HijriCalendarByCityMonthRequest;
type requests$1_HijriCalendarByCityYearRequest = HijriCalendarByCityYearRequest;
declare const requests$1_HijriCalendarByCityYearRequest: typeof HijriCalendarByCityYearRequest;
type requests$1_HijriCalendarByCoordinatesMonthRequest = HijriCalendarByCoordinatesMonthRequest;
declare const requests$1_HijriCalendarByCoordinatesMonthRequest: typeof HijriCalendarByCoordinatesMonthRequest;
type requests$1_HijriCalendarByCoordinatesYearRequest = HijriCalendarByCoordinatesYearRequest;
declare const requests$1_HijriCalendarByCoordinatesYearRequest: typeof HijriCalendarByCoordinatesYearRequest;
type requests$1_HijriHolidaysRequest = HijriHolidaysRequest;
declare const requests$1_HijriHolidaysRequest: typeof HijriHolidaysRequest;
type requests$1_IslamicHolidaysByHijriYearRequest = IslamicHolidaysByHijriYearRequest;
declare const requests$1_IslamicHolidaysByHijriYearRequest: typeof IslamicHolidaysByHijriYearRequest;
type requests$1_IslamicYearFromGregorianForRamadanRequest = IslamicYearFromGregorianForRamadanRequest;
declare const requests$1_IslamicYearFromGregorianForRamadanRequest: typeof IslamicYearFromGregorianForRamadanRequest;
type requests$1_NextHijriHolidayRequest = NextHijriHolidayRequest;
declare const requests$1_NextHijriHolidayRequest: typeof NextHijriHolidayRequest;
type requests$1_NextPrayerByAddressRequest = NextPrayerByAddressRequest;
declare const requests$1_NextPrayerByAddressRequest: typeof NextPrayerByAddressRequest;
type requests$1_NextPrayerByCoordinatesRequest = NextPrayerByCoordinatesRequest;
declare const requests$1_NextPrayerByCoordinatesRequest: typeof NextPrayerByCoordinatesRequest;
type requests$1_PrayerTimesOptions = PrayerTimesOptions;
declare const requests$1_PrayerTimesOptions: typeof PrayerTimesOptions;
type requests$1_PrayerTimesTune = PrayerTimesTune;
declare const requests$1_PrayerTimesTune: typeof PrayerTimesTune;
type requests$1_QiblaCompassRequest = QiblaCompassRequest;
declare const requests$1_QiblaCompassRequest: typeof QiblaCompassRequest;
type requests$1_QiblaDirectionRequest = QiblaDirectionRequest;
declare const requests$1_QiblaDirectionRequest: typeof QiblaDirectionRequest;
declare namespace requests$1 {
  export { requests$1_AsmaAlHusnaAllRequest as AsmaAlHusnaAllRequest, requests$1_AsmaAlHusnaByNumberRequest as AsmaAlHusnaByNumberRequest, requests$1_CalendarByAddressDateRangeRequest as CalendarByAddressDateRangeRequest, requests$1_CalendarByCityDateRangeRequest as CalendarByCityDateRangeRequest, requests$1_CalendarByCoordinatesDateRangeRequest as CalendarByCoordinatesDateRangeRequest, requests$1_CalendarOptions as CalendarOptions, requests$1_DailyPrayerTimesByAddressRequest as DailyPrayerTimesByAddressRequest, requests$1_DailyPrayerTimesByCityRequest as DailyPrayerTimesByCityRequest, requests$1_DailyPrayerTimesByCoordinatesRequest as DailyPrayerTimesByCoordinatesRequest, requests$1_GToHCalendarRequest as GToHCalendarRequest, requests$1_GToHRequest as GToHRequest, requests$1_GregorianCalendarByAddressMonthRequest as GregorianCalendarByAddressMonthRequest, requests$1_GregorianCalendarByAddressYearRequest as GregorianCalendarByAddressYearRequest, requests$1_GregorianCalendarByCityMonthRequest as GregorianCalendarByCityMonthRequest, requests$1_GregorianCalendarByCityYearRequest as GregorianCalendarByCityYearRequest, requests$1_GregorianCalendarByCoordinatesMonthRequest as GregorianCalendarByCoordinatesMonthRequest, requests$1_GregorianCalendarByCoordinatesYearRequest as GregorianCalendarByCoordinatesYearRequest, requests$1_HToGCalendarRequest as HToGCalendarRequest, requests$1_HToGRequest as HToGRequest, requests$1_HijriCalendarByAddressMonthRequest as HijriCalendarByAddressMonthRequest, requests$1_HijriCalendarByAddressYearRequest as HijriCalendarByAddressYearRequest, requests$1_HijriCalendarByCityMonthRequest as HijriCalendarByCityMonthRequest, requests$1_HijriCalendarByCityYearRequest as HijriCalendarByCityYearRequest, requests$1_HijriCalendarByCoordinatesMonthRequest as HijriCalendarByCoordinatesMonthRequest, requests$1_HijriCalendarByCoordinatesYearRequest as HijriCalendarByCoordinatesYearRequest, requests$1_HijriHolidaysRequest as HijriHolidaysRequest, requests$1_IslamicHolidaysByHijriYearRequest as IslamicHolidaysByHijriYearRequest, requests$1_IslamicYearFromGregorianForRamadanRequest as IslamicYearFromGregorianForRamadanRequest, requests$1_NextHijriHolidayRequest as NextHijriHolidayRequest, requests$1_NextPrayerByAddressRequest as NextPrayerByAddressRequest, requests$1_NextPrayerByCoordinatesRequest as NextPrayerByCoordinatesRequest, requests$1_PrayerTimesOptions as PrayerTimesOptions, requests$1_PrayerTimesTune as PrayerTimesTune, requests$1_QiblaCompassRequest as QiblaCompassRequest, requests$1_QiblaDirectionRequest as QiblaDirectionRequest };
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

type types_Ayah = Ayah;
type types_AyahListResponse = AyahListResponse;
type types_AyahResponse = AyahResponse;
type types_Edition = Edition;
type types_EditionListResponse = EditionListResponse;
type types_MetaCount = MetaCount;
type types_MetaData = MetaData;
type types_MetaReference = MetaReference;
type types_MetaResponse = MetaResponse;
type types_MetaSajdaReference = MetaSajdaReference;
type types_MetaSajdaSection = MetaSajdaSection;
type types_MetaSection = MetaSection;
type types_MetaSurahReference = MetaSurahReference;
type types_MetaSurahSection = MetaSurahSection;
type types_Quran = Quran;
type types_QuranResponse = QuranResponse;
type types_QuranSegment = QuranSegment;
type types_QuranSegmentResponse = QuranSegmentResponse;
type types_QuranSurah = QuranSurah;
type types_SajdaAyah = SajdaAyah;
type types_SajdaData = SajdaData;
type types_SajdaInfo = SajdaInfo;
type types_SajdaResponse = SajdaResponse;
type types_SearchEdition = SearchEdition;
type types_SearchMatch = SearchMatch;
type types_SearchResponse = SearchResponse;
type types_SearchResult = SearchResult;
type types_StringListResponse = StringListResponse;
type types_Surah = Surah;
type types_SurahEditionsResponse = SurahEditionsResponse;
type types_SurahListResponse = SurahListResponse;
type types_SurahReference = SurahReference;
type types_SurahResponse = SurahResponse;
declare namespace types {
  export type { types_Ayah as Ayah, types_AyahListResponse as AyahListResponse, types_AyahResponse as AyahResponse, types_Edition as Edition, types_EditionListResponse as EditionListResponse, types_MetaCount as MetaCount, types_MetaData as MetaData, types_MetaReference as MetaReference, types_MetaResponse as MetaResponse, types_MetaSajdaReference as MetaSajdaReference, types_MetaSajdaSection as MetaSajdaSection, types_MetaSection as MetaSection, types_MetaSurahReference as MetaSurahReference, types_MetaSurahSection as MetaSurahSection, types_Quran as Quran, types_QuranResponse as QuranResponse, types_QuranSegment as QuranSegment, types_QuranSegmentResponse as QuranSegmentResponse, types_QuranSurah as QuranSurah, types_SajdaAyah as SajdaAyah, types_SajdaData as SajdaData, types_SajdaInfo as SajdaInfo, types_SajdaResponse as SajdaResponse, types_SearchEdition as SearchEdition, types_SearchMatch as SearchMatch, types_SearchResponse as SearchResponse, types_SearchResult as SearchResult, types_StringListResponse as StringListResponse, types_Surah as Surah, types_SurahEditionsResponse as SurahEditionsResponse, types_SurahListResponse as SurahListResponse, types_SurahReference as SurahReference, types_SurahResponse as SurahResponse };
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
declare class RandomAyahRequest {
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
declare class AyahByNumberRequest {
    readonly number: number;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(number: number, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class AyahByNumberEditionRequest {
    readonly number: number;
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(number: number, edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class AyahByNumberEditionsRequest {
    readonly number: number;
    readonly editions: string[];
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(number: number, editions: string[], acceptEncoding?: ContentEncoding | null);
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
declare class EditionTypesRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class EditionTypeRequest {
    readonly type: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(type: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class EditionFormatsRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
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
declare class EditionLanguagesRequest {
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
declare class JuzRequest {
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
declare class PageRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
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
declare class HizbQuarterRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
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
declare class RukuRequest {
    readonly number: number;
    readonly options: SectionOptions;
    constructor(number: number, options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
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
declare class ManzilRequest {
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
declare class MetaRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class QuranRequest {
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class QuranByEditionRequest {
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
declare class SajdaByEditionRequest {
    readonly edition: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(edition: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class SearchRequest {
    readonly word: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(word: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class SearchSurahRequest {
    readonly word: string;
    readonly surah: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(word: string, surah: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
    toHeaders(): Record<string, string>;
}
declare class SearchSurahLanguageRequest {
    readonly word: string;
    readonly surah: string;
    readonly language: string;
    readonly acceptEncoding?: ContentEncoding | null;
    constructor(word: string, surah: string, language: string, acceptEncoding?: ContentEncoding | null);
    path(): string;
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
    readonly editions: string[];
    readonly options: SectionOptions;
    constructor(number: number, editions: string[], options?: SectionOptions);
    path(): string;
    toQuery(): QueryParams;
    toHeaders(): Record<string, string>;
}

type requests_AyahByNumberEditionRequest = AyahByNumberEditionRequest;
declare const requests_AyahByNumberEditionRequest: typeof AyahByNumberEditionRequest;
type requests_AyahByNumberEditionsRequest = AyahByNumberEditionsRequest;
declare const requests_AyahByNumberEditionsRequest: typeof AyahByNumberEditionsRequest;
type requests_AyahByNumberRequest = AyahByNumberRequest;
declare const requests_AyahByNumberRequest: typeof AyahByNumberRequest;
type requests_EditionFormatRequest = EditionFormatRequest;
declare const requests_EditionFormatRequest: typeof EditionFormatRequest;
type requests_EditionFormatsRequest = EditionFormatsRequest;
declare const requests_EditionFormatsRequest: typeof EditionFormatsRequest;
type requests_EditionLanguageRequest = EditionLanguageRequest;
declare const requests_EditionLanguageRequest: typeof EditionLanguageRequest;
type requests_EditionLanguagesRequest = EditionLanguagesRequest;
declare const requests_EditionLanguagesRequest: typeof EditionLanguagesRequest;
type requests_EditionListRequest = EditionListRequest;
declare const requests_EditionListRequest: typeof EditionListRequest;
type requests_EditionTypeRequest = EditionTypeRequest;
declare const requests_EditionTypeRequest: typeof EditionTypeRequest;
type requests_EditionTypesRequest = EditionTypesRequest;
declare const requests_EditionTypesRequest: typeof EditionTypesRequest;
type requests_HizbQuarterByEditionRequest = HizbQuarterByEditionRequest;
declare const requests_HizbQuarterByEditionRequest: typeof HizbQuarterByEditionRequest;
type requests_HizbQuarterRequest = HizbQuarterRequest;
declare const requests_HizbQuarterRequest: typeof HizbQuarterRequest;
type requests_JuzByEditionRequest = JuzByEditionRequest;
declare const requests_JuzByEditionRequest: typeof JuzByEditionRequest;
type requests_JuzRequest = JuzRequest;
declare const requests_JuzRequest: typeof JuzRequest;
type requests_ManzilByEditionRequest = ManzilByEditionRequest;
declare const requests_ManzilByEditionRequest: typeof ManzilByEditionRequest;
type requests_ManzilRequest = ManzilRequest;
declare const requests_ManzilRequest: typeof ManzilRequest;
type requests_MetaRequest = MetaRequest;
declare const requests_MetaRequest: typeof MetaRequest;
type requests_PageByEditionRequest = PageByEditionRequest;
declare const requests_PageByEditionRequest: typeof PageByEditionRequest;
type requests_PageRequest = PageRequest;
declare const requests_PageRequest: typeof PageRequest;
type requests_QuranByEditionRequest = QuranByEditionRequest;
declare const requests_QuranByEditionRequest: typeof QuranByEditionRequest;
type requests_QuranRequest = QuranRequest;
declare const requests_QuranRequest: typeof QuranRequest;
type requests_RandomAyahByEditionRequest = RandomAyahByEditionRequest;
declare const requests_RandomAyahByEditionRequest: typeof RandomAyahByEditionRequest;
type requests_RandomAyahByEditionsRequest = RandomAyahByEditionsRequest;
declare const requests_RandomAyahByEditionsRequest: typeof RandomAyahByEditionsRequest;
type requests_RandomAyahRequest = RandomAyahRequest;
declare const requests_RandomAyahRequest: typeof RandomAyahRequest;
type requests_RukuByEditionRequest = RukuByEditionRequest;
declare const requests_RukuByEditionRequest: typeof RukuByEditionRequest;
type requests_RukuRequest = RukuRequest;
declare const requests_RukuRequest: typeof RukuRequest;
type requests_SajdaByEditionRequest = SajdaByEditionRequest;
declare const requests_SajdaByEditionRequest: typeof SajdaByEditionRequest;
type requests_SajdaRequest = SajdaRequest;
declare const requests_SajdaRequest: typeof SajdaRequest;
type requests_SearchRequest = SearchRequest;
declare const requests_SearchRequest: typeof SearchRequest;
type requests_SearchSurahLanguageRequest = SearchSurahLanguageRequest;
declare const requests_SearchSurahLanguageRequest: typeof SearchSurahLanguageRequest;
type requests_SearchSurahRequest = SearchSurahRequest;
declare const requests_SearchSurahRequest: typeof SearchSurahRequest;
type requests_SectionOptions = SectionOptions;
declare const requests_SectionOptions: typeof SectionOptions;
type requests_SurahByEditionRequest = SurahByEditionRequest;
declare const requests_SurahByEditionRequest: typeof SurahByEditionRequest;
type requests_SurahByEditionsRequest = SurahByEditionsRequest;
declare const requests_SurahByEditionsRequest: typeof SurahByEditionsRequest;
type requests_SurahListRequest = SurahListRequest;
declare const requests_SurahListRequest: typeof SurahListRequest;
type requests_SurahRequest = SurahRequest;
declare const requests_SurahRequest: typeof SurahRequest;
declare namespace requests {
  export { requests_AyahByNumberEditionRequest as AyahByNumberEditionRequest, requests_AyahByNumberEditionsRequest as AyahByNumberEditionsRequest, requests_AyahByNumberRequest as AyahByNumberRequest, requests_EditionFormatRequest as EditionFormatRequest, requests_EditionFormatsRequest as EditionFormatsRequest, requests_EditionLanguageRequest as EditionLanguageRequest, requests_EditionLanguagesRequest as EditionLanguagesRequest, requests_EditionListRequest as EditionListRequest, requests_EditionTypeRequest as EditionTypeRequest, requests_EditionTypesRequest as EditionTypesRequest, requests_HizbQuarterByEditionRequest as HizbQuarterByEditionRequest, requests_HizbQuarterRequest as HizbQuarterRequest, requests_JuzByEditionRequest as JuzByEditionRequest, requests_JuzRequest as JuzRequest, requests_ManzilByEditionRequest as ManzilByEditionRequest, requests_ManzilRequest as ManzilRequest, requests_MetaRequest as MetaRequest, requests_PageByEditionRequest as PageByEditionRequest, requests_PageRequest as PageRequest, requests_QuranByEditionRequest as QuranByEditionRequest, requests_QuranRequest as QuranRequest, requests_RandomAyahByEditionRequest as RandomAyahByEditionRequest, requests_RandomAyahByEditionsRequest as RandomAyahByEditionsRequest, requests_RandomAyahRequest as RandomAyahRequest, requests_RukuByEditionRequest as RukuByEditionRequest, requests_RukuRequest as RukuRequest, requests_SajdaByEditionRequest as SajdaByEditionRequest, requests_SajdaRequest as SajdaRequest, requests_SearchRequest as SearchRequest, requests_SearchSurahLanguageRequest as SearchSurahLanguageRequest, requests_SearchSurahRequest as SearchSurahRequest, requests_SectionOptions as SectionOptions, requests_SurahByEditionRequest as SurahByEditionRequest, requests_SurahByEditionsRequest as SurahByEditionsRequest, requests_SurahListRequest as SurahListRequest, requests_SurahRequest as SurahRequest };
}

declare class AlQuranClient {
    private readonly http;
    static readonly DEFAULT_BASE_URL = "https://api.alquran.cloud/v1";
    constructor(http: HttpClient);
    static create(options?: ClientOptions): AlQuranClient;
    randomAyah(request: RandomAyahRequest): Promise<AyahResponse>;
    randomAyahByEdition(request: RandomAyahByEditionRequest): Promise<AyahResponse>;
    randomAyahByEditions(request: RandomAyahByEditionsRequest): Promise<AyahListResponse>;
    ayahByNumber(request: AyahByNumberRequest): Promise<AyahResponse>;
    ayahByNumberEdition(request: AyahByNumberEditionRequest): Promise<AyahResponse>;
    ayahByNumberEditions(request: AyahByNumberEditionsRequest): Promise<AyahListResponse>;
    editions(request: EditionListRequest): Promise<EditionListResponse>;
    editionTypes(request: EditionTypesRequest): Promise<StringListResponse>;
    editionsByType(request: EditionTypeRequest): Promise<EditionListResponse>;
    editionFormats(request: EditionFormatsRequest): Promise<StringListResponse>;
    editionsByFormat(request: EditionFormatRequest): Promise<EditionListResponse>;
    editionLanguages(request: EditionLanguagesRequest): Promise<StringListResponse>;
    editionsByLanguage(request: EditionLanguageRequest): Promise<EditionListResponse>;
    hizbQuarter(request: HizbQuarterRequest): Promise<QuranSegmentResponse>;
    hizbQuarterByEdition(request: HizbQuarterByEditionRequest): Promise<QuranSegmentResponse>;
    juz(request: JuzRequest): Promise<QuranSegmentResponse>;
    juzByEdition(request: JuzByEditionRequest): Promise<QuranSegmentResponse>;
    manzil(request: ManzilRequest): Promise<QuranSegmentResponse>;
    manzilByEdition(request: ManzilByEditionRequest): Promise<QuranSegmentResponse>;
    page(request: PageRequest): Promise<QuranSegmentResponse>;
    pageByEdition(request: PageByEditionRequest): Promise<QuranSegmentResponse>;
    ruku(request: RukuRequest): Promise<QuranSegmentResponse>;
    rukuByEdition(request: RukuByEditionRequest): Promise<QuranSegmentResponse>;
    meta(request: MetaRequest): Promise<MetaResponse>;
    quran(request: QuranRequest): Promise<QuranResponse>;
    quranByEdition(request: QuranByEditionRequest): Promise<QuranResponse>;
    sajda(request: SajdaRequest): Promise<SajdaResponse>;
    sajdaByEdition(request: SajdaByEditionRequest): Promise<SajdaResponse>;
    search(request: SearchRequest): Promise<SearchResponse>;
    searchBySurah(request: SearchSurahRequest): Promise<SearchResponse>;
    searchBySurahLanguage(request: SearchSurahLanguageRequest): Promise<SearchResponse>;
    surahList(request: SurahListRequest): Promise<SurahListResponse>;
    surah(request: SurahRequest): Promise<SurahResponse>;
    surahByEdition(request: SurahByEditionRequest): Promise<SurahResponse>;
    surahByEditions(request: SurahByEditionsRequest): Promise<SurahEditionsResponse>;
}

export { AlAdhanClient, enums$1 as AlAdhanEnums, requests$1 as AlAdhanRequests, types$1 as AlAdhanTypes, AlQuranClient, enums as AlQuranEnums, requests as AlQuranRequests, types as AlQuranTypes, type ApiError, ApiException, type BinaryResponse, type ClientOptions };
