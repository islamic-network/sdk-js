import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { CategoriesResponse, CompaniesResponse } from "./types";
import type {
  CategoriesRequest,
  CategoryCompaniesRequest,
  CompaniesRequest,
  CompanyRequest,
  SearchRequest
} from "./requests";

export class BoycottIsraeliClient {
  static readonly DEFAULT_BASE_URL = "https://api.boycottisraeli.biz/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): BoycottIsraeliClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? BoycottIsraeliClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new BoycottIsraeliClient(http);
  }

  /** Async factory mirroring {@link BoycottIsraeliClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<BoycottIsraeliClient> {
    return BoycottIsraeliClient.create(options);
  }

  categories(request: CategoriesRequest): Promise<CategoriesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  categoryCompanies(request: CategoryCompaniesRequest): Promise<CompaniesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  companies(request: CompaniesRequest): Promise<CompaniesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  company(request: CompanyRequest): Promise<CompaniesResponse> {
    return this.http.getJson(request.path());
  }

  search(request: SearchRequest): Promise<CompaniesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
