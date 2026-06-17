import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { MonthSermons, SermonLanguage, SermonSource } from "./types";
import type { LanguagesRequest, MonthSermonsRequest, SourcesRequest, YearSermonsRequest } from "./requests";

export class SermonsClient {
  static readonly DEFAULT_BASE_URL = "https://sermons.islamic.network/api";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): SermonsClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? SermonsClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new SermonsClient(http);
  }

  /** Async factory mirroring {@link SermonsClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<SermonsClient> {
    return SermonsClient.create(options);
  }

  sources(request: SourcesRequest): Promise<SermonSource[]> {
    return this.http.getJson(request.path());
  }

  languages(request: LanguagesRequest): Promise<SermonLanguage[]> {
    return this.http.getJson(request.path());
  }

  yearSermons(request: YearSermonsRequest): Promise<MonthSermons[]> {
    return this.http.getJson(request.path());
  }

  monthSermons(request: MonthSermonsRequest): Promise<MonthSermons> {
    return this.http.getJson(request.path());
  }
}
