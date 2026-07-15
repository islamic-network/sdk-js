import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type {
  CalendarDayResponse,
  CalendarMonthResponse,
  CalendarTodayResponse,
  EventResponse,
  EventsPeopleResponse,
  EventsResponse,
  EventsSearchResponse,
  PersonEventsResponse
} from "./types";
import type {
  CalendarDayRequest,
  CalendarMonthRequest,
  CalendarTodayRequest,
  EventRequest,
  EventsRequest,
  PeopleRequest,
  PersonEventsRequest,
  SearchRequest
} from "./requests";

export class EventsClient {
  static readonly DEFAULT_BASE_URL = "https://events.api.islamic.network/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): EventsClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? EventsClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new EventsClient(http);
  }

  /** Async factory mirroring {@link EventsClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<EventsClient> {
    return EventsClient.create(options);
  }

  /** `GET /events` — all events (summaries), calendar order, paginated. */
  events(request: EventsRequest): Promise<EventsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /events/{slug}` — the full event. */
  event(request: EventRequest): Promise<EventResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
  calendarToday(request: CalendarTodayRequest): Promise<CalendarTodayResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /calendar/{month}` — events observed in a Hijri month. */
  calendarMonth(request: CalendarMonthRequest): Promise<CalendarMonthResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /calendar/{month}/{day}` — events observed on a Hijri day. */
  calendarDay(request: CalendarDayRequest): Promise<CalendarDayResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /people` — people referenced by events, with shared slugs. */
  people(request: PeopleRequest): Promise<EventsPeopleResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /people/{slug}/events` — events involving a person. */
  personEvents(request: PersonEventsRequest): Promise<PersonEventsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /search?q=` — diacritic-folded search across titles, descriptions and sources. */
  search(request: SearchRequest): Promise<EventsSearchResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
