export interface DateDesignation {
  abbreviated: string;
  expanded: string;
}

export interface Month {
  number: number;
  en: string;
  ar?: string | null;
  days?: number | null;
}

export interface Weekday {
  en: string;
  ar?: string | null;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface HijriDate {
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

export interface GregorianDate {
  date: string;
  format: string;
  day: string;
  weekday: Weekday;
  month: Month;
  year: string;
  designation: DateDesignation;
  lunarSighting?: boolean | null;
}

export interface IslamicMonth {
  number: number;
  en: string;
  ar: string;
}

export interface HijriCalendarDate {
  hijri: HijriDate;
  gregorian: GregorianDate;
}

export interface HijriCalendarListResponse {
  code: number;
  status: string;
  data: HijriCalendarDate[];
}

export interface HijriCalendarSingleResponse {
  code: number;
  status: string;
  data: HijriCalendarDate;
}

export interface HijriHolidayListResponse {
  code: number;
  status: string;
  data: string[];
}

export interface HijriNumericResponse {
  code: number;
  status: string;
  data: number;
}

export interface SpecialDay {
  month: number;
  day: number;
  name: string;
}

export interface SpecialDaysResponse {
  code: number;
  status: string;
  data: SpecialDay[];
}

export interface IslamicCalendarMethod {
  id: string;
  name: string;
  description: string;
  validity: string;
}

export interface IslamicCalendarMethodsResponse {
  code: number;
  status: string;
  data: IslamicCalendarMethod[];
}

export interface IslamicMonthsResponse {
  code: number;
  status: string;
  data: Record<string, IslamicMonth>;
}

export interface AsmaAlHusnaTranslation {
  meaning: string;
}

export interface AsmaAlHusnaName {
  name: string;
  transliteration: string;
  number: number;
  en: AsmaAlHusnaTranslation;
}

export interface AsmaAlHusnaListResponse {
  code: number;
  status: string;
  data: AsmaAlHusnaName[];
}

export interface QiblaDirection {
  latitude: number;
  longitude: number;
  direction: number;
}

export interface QiblaDirectionResponse {
  code: number;
  status: string;
  data: QiblaDirection;
}

export interface PrayerTimings {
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

export interface PrayerDate {
  readable: string;
  timestamp: string;
  hijri: HijriDate;
  gregorian: GregorianDate;
}

export interface PrayerOffset {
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

export interface PrayerMethod {
  id: number;
  name: string;
  params: Record<string, number | string | boolean | null>;
  location?: GeoLocation | null;
}

export interface PrayerMethodDefinition {
  id: number;
  params: Record<string, number | string | boolean | null>;
  name?: string | null;
  location?: GeoLocation | null;
}

export interface PrayerMeta {
  latitude: number;
  longitude: number;
  timezone: string;
  method: PrayerMethod;
  latitudeAdjustmentMethod: string;
  midnightMode: string;
  school: string;
  offset: PrayerOffset;
}

export interface PrayerTimesData {
  timings: PrayerTimings;
  date: PrayerDate;
  meta: PrayerMeta;
}

export interface PrayerTimesResponse {
  code: number;
  status: string;
  data: PrayerTimesData;
}

export interface PrayerCalendarEntry {
  timings: PrayerTimings;
  date: PrayerDate;
  meta: PrayerMeta;
}

export interface PrayerCalendarMonthResponse {
  code: number;
  status: string;
  data: PrayerCalendarEntry[];
}

export interface PrayerCalendarYearResponse {
  code: number;
  status: string;
  data: Record<string, PrayerCalendarEntry[]>;
}

export interface NextPrayerData {
  timings: Record<string, string>;
  date: PrayerDate;
  meta: PrayerMeta;
}

export interface NextPrayerResponse {
  code: number;
  status: string;
  data: NextPrayerData;
}

export interface PrayerMethodsResponse {
  code: number;
  status: string;
  data: Record<string, PrayerMethodDefinition>;
}
