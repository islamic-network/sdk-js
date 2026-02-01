export type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type QueryValue = string | number | boolean;
export type QueryParams = Record<string, QueryValue | null | undefined>;

export interface ApiError {
  code: number;
  status: string;
  data: string | Record<string, unknown> | null;
}

export interface BinaryResponse {
  contentType: string;
  body: Uint8Array;
}
