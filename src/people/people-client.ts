import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { BinaryResponse } from "../http/types";
import type {
  PeopleResponse,
  PeopleSearchResponse,
  PersonEventsResponse,
  PersonQuotesResponse,
  PersonResponse
} from "./types";
import type {
  AssetRequest,
  PeopleRequest,
  PersonEventsRequest,
  PersonQuotesRequest,
  PersonRequest,
  SearchRequest
} from "./requests";

export class PeopleClient {
  static readonly DEFAULT_BASE_URL = "https://people.api.islamic.network/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): PeopleClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? PeopleClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new PeopleClient(http);
  }

  /** Async factory mirroring {@link PeopleClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<PeopleClient> {
    return PeopleClient.create(options);
  }

  /** `GET /people` — the canonical registry (summaries), slug order; filter with `?kind=`. */
  people(request: PeopleRequest): Promise<PeopleResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /people/{slug}` — the full person: biography plus aggregated events and quotes. */
  person(request: PersonRequest): Promise<PersonResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /people/{slug}/events` — the person's full event list. */
  personEvents(request: PersonEventsRequest): Promise<PersonEventsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /people/{slug}/quotes` — the person's full quote list. */
  personQuotes(request: PersonQuotesRequest): Promise<PersonQuotesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /assets/{id}` — the person's imagery as binary image data. */
  asset(request: AssetRequest): Promise<BinaryResponse> {
    return this.http.getBinary(request.path());
  }

  /** `GET /search?q=` — diacritic-folded search across names, honorifics and biographies. */
  search(request: SearchRequest): Promise<PeopleSearchResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
