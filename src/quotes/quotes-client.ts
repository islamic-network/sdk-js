import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { PersonQuotesResponse, QuoteResponse, QuotesResponse, QuotesSearchResponse } from "./types";
import type {
  PersonQuotesRequest,
  QuoteRequest,
  QuotesRequest,
  RandomQuoteRequest,
  SearchRequest
} from "./requests";

export class QuotesClient {
  static readonly DEFAULT_BASE_URL = "https://quotes.api.islamic.network/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): QuotesClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? QuotesClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new QuotesClient(http);
  }

  /** Async factory mirroring {@link QuotesClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<QuotesClient> {
    return QuotesClient.create(options);
  }

  /** `GET /quotes` — paginated list, full entries; filters via {@link QuotesRequest}. */
  quotes(request: QuotesRequest): Promise<QuotesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /quotes/{id}` — a single quote by its public numeric id. */
  quote(request: QuoteRequest): Promise<QuoteResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /quotes/random` — one random quote; accepts the same filters as the list. */
  random(request: RandomQuoteRequest): Promise<QuoteResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /people/{slug}/quotes` — a person's quotes. */
  personQuotes(request: PersonQuotesRequest): Promise<PersonQuotesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /search?q=` — diacritic-folded search across original text, translations, source and tags. */
  search(request: SearchRequest): Promise<QuotesSearchResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
