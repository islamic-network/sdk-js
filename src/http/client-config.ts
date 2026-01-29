import type { FetchLike, QueryParams } from "./types";

export interface ClientOptions {
  baseUrl?: string;
  defaultHeaders?: Record<string, string>;
  defaultQuery?: QueryParams;
  timeoutMs?: number;
  userAgent?: string;
  fetch?: FetchLike;
}
