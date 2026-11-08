import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type {
  CalendarTodayResponse,
  DayResponse,
  DaysResponse,
  MonthResponse,
  MonthsResponse,
  ObservanceResponse,
  ObservancesResponse,
  PraySearchResponse,
  RecitationResponse,
  RecitationsResponse,
  SalaatResponse,
  SalaatsResponse
} from "./types";
import type {
  AdhkaarRequest,
  AdhkaarsRequest,
  CalendarDayRequest,
  CalendarMonthRequest,
  CalendarTodayRequest,
  DaysRequest,
  DuaRequest,
  DuasRequest,
  MonthsRequest,
  ObservanceRequest,
  ObservancesRequest,
  SalaatRequest,
  SalaatsRequest,
  SalawaatRequest,
  SalawaatsRequest,
  SearchRequest
} from "./requests";

export class PrayClient {
  static readonly DEFAULT_BASE_URL = "https://pray.api.islamic.network/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): PrayClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? PrayClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new PrayClient(http);
  }

  /** Async factory mirroring {@link PrayClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<PrayClient> {
    return PrayClient.create(options);
  }

  /** `GET /months` — all 12 Hijri months. */
  months(request: MonthsRequest): Promise<MonthsResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
  calendarToday(request: CalendarTodayRequest): Promise<CalendarTodayResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /calendar/{month}` — month detail with its day records and prayers. */
  calendarMonth(request: CalendarMonthRequest): Promise<MonthResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /calendar/{month}/{day}` — the full day record. */
  calendarDay(request: CalendarDayRequest): Promise<DayResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /days` — all day records (summaries) in calendar order. */
  days(request: DaysRequest): Promise<DaysResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /observances` — days fixed by a weekday rule (the first Friday of Rajab), in calendar order. */
  observances(request: ObservancesRequest): Promise<ObservancesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /observances/{slug}` — the full observance, its recitations expanded. */
  observance(request: ObservanceRequest): Promise<ObservanceResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /salaats` — prayer summaries. */
  salaats(request: SalaatsRequest): Promise<SalaatsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /salaats/{slug}` — the full prayer record. */
  salaat(request: SalaatRequest): Promise<SalaatResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /salawaats` — ṣalawāt summaries. */
  salawaats(request: SalawaatsRequest): Promise<RecitationsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /salawaats/{slug}` — the full ṣalawāt record. */
  salawaat(request: SalawaatRequest): Promise<RecitationResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /adhkaars` — dhikr summaries. */
  adhkaars(request: AdhkaarsRequest): Promise<RecitationsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /adhkaars/{slug}` — the full dhikr record. */
  adhkaar(request: AdhkaarRequest): Promise<RecitationResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /duas` — duʿā summaries. */
  duas(request: DuasRequest): Promise<RecitationsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /duas/{slug}` — the full duʿā record. */
  dua(request: DuaRequest): Promise<RecitationResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /search?q=` — diacritic-folded search across names, formulas, translations and prose. */
  search(request: SearchRequest): Promise<PraySearchResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
