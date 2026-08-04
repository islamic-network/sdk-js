import { buildUrl } from "../utils/http";
import type { ApiError, BinaryResponse, FetchLike, QueryParams } from "./types";
import { ApiException } from "./api-exception";

export interface HttpClientConfig {
  baseUrl: string;
  defaultHeaders?: Record<string, string>;
  defaultQuery?: QueryParams;
  timeoutMs?: number;
  userAgent?: string;
  fetch?: FetchLike;
}

export class HttpClient {
  private static readonly MAX_ATTEMPTS = 2;
  private readonly baseUrl: string;
  private readonly defaultHeaders: Record<string, string>;
  private readonly defaultQuery: QueryParams;
  private readonly timeoutMs: number | null;
  private readonly userAgent: string | null;
  private readonly fetchImpl: FetchLike;

  constructor(config: HttpClientConfig) {
    this.baseUrl = config.baseUrl;
    this.defaultHeaders = config.defaultHeaders ?? {};
    this.defaultQuery = config.defaultQuery ?? {};
    this.timeoutMs = config.timeoutMs ?? null;
    this.userAgent = config.userAgent ?? null;
    if (config.fetch) {
      this.fetchImpl = config.fetch;
    } else if (typeof fetch !== "undefined") {
      this.fetchImpl = fetch.bind(globalThis);
    } else {
      throw new Error("Global fetch is not available. Provide a fetch implementation.");
    }
  }

  async getJson<T>(path: string, query: QueryParams = {}, headers: Record<string, string> = {}): Promise<T> {
    return this.requestJson<T>("GET", path, query, headers);
  }

  async requestJson<T>(
    method: string,
    path: string,
    query: QueryParams = {},
    headers: Record<string, string> = {},
    body?: unknown
  ): Promise<T> {
    const encodedBody = body === undefined ? undefined : JSON.stringify(body);
    const requestHeaders =
      encodedBody === undefined ? headers : { "Content-Type": "application/json", ...headers };

    const response = await this.sendWithRetry(path, query, requestHeaders, method, encodedBody);

    if (!response.ok) {
      throw await ApiException.fromResponse(response);
    }

    const payload = (await response.json()) as T | null;
    if (payload === null || typeof payload !== "object") {
      throw new ApiException("Expected JSON response body", response.status, null);
    }

    return payload as T;
  }

  async getBinary(path: string, query: QueryParams = {}, headers: Record<string, string> = {}): Promise<BinaryResponse> {
    const response = await this.sendWithRetry(path, query, headers);

    if (!response.ok) {
      throw await ApiException.fromResponse(response);
    }

    const contentType = response.headers.get("Content-Type") ?? "application/octet-stream";
    const buffer = new Uint8Array(await response.arrayBuffer());

    return { contentType, body: buffer };
  }

  private mergeQuery(query: QueryParams): QueryParams {
    return { ...this.defaultQuery, ...query };
  }

  private mergeHeaders(headers: Record<string, string>): Record<string, string> {
    const merged: Record<string, string> = { ...this.defaultHeaders, ...headers };
    if (this.userAgent) {
      merged["User-Agent"] = this.userAgent;
    }
    return merged;
  }

  private async sendWithRetry(
    path: string,
    query: QueryParams,
    headers: Record<string, string>,
    method: string = "GET",
    body?: string
  ): Promise<Response> {
    const url = buildUrl(this.baseUrl, path, this.mergeQuery(query));
    const mergedHeaders = this.mergeHeaders(headers);

    let attempt = 0;
    while (true) {
      attempt += 1;
      let controller: AbortController | null = null;
      let timeoutId: ReturnType<typeof setTimeout> | null = null;

      if (this.timeoutMs !== null && typeof AbortController !== "undefined") {
        controller = new AbortController();
        timeoutId = setTimeout(() => controller?.abort(), this.timeoutMs);
      }

      try {
        const requestInit: RequestInit = {
          method,
          headers: mergedHeaders
        };

        if (body !== undefined) {
          requestInit.body = body;
        }

        if (controller) {
          requestInit.signal = controller.signal;
        }

        const response = await this.fetchImpl(url, requestInit);

        if (timeoutId) {
          clearTimeout(timeoutId);
        }

        if (response.status === 429 && attempt < HttpClient.MAX_ATTEMPTS) {
          await this.delay(1000);
          continue;
        }

        return response;
      } catch (error) {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }

        // Only GETs are retried after a transport failure — a non-GET may
        // already have been applied by the time the connection dropped.
        if (method === "GET" && attempt < HttpClient.MAX_ATTEMPTS) {
          await this.delay(1000);
          continue;
        }

        throw error;
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export type { ApiError, BinaryResponse } from "./types";
export { ApiException } from "./api-exception";
