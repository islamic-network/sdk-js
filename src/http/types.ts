export type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type QueryValue = string | number | boolean;
export type QueryParams = Record<string, QueryValue | null | undefined>;

export interface ApiError {
  code: number;
  status: string;
  data: string | Record<string, unknown> | null;
}

export class ApiException extends Error {
  readonly statusCode: number;
  readonly error: ApiError | null;

  constructor(message: string, statusCode: number, error: ApiError | null = null) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
  }

  static async fromResponse(response: Response): Promise<ApiException> {
    const statusCode = response.status;
    let error: ApiError | null = null;

    try {
      const payload = (await response.json()) as Partial<ApiError> | null;
      if (
        payload &&
        typeof payload === "object" &&
        typeof payload.code === "number" &&
        typeof payload.status === "string"
      ) {
        const data =
          typeof payload.data === "string" || payload.data === null || typeof payload.data === "object"
            ? (payload.data as ApiError["data"])
            : null;
        error = { code: payload.code, status: payload.status, data };
      }
    } catch {
      error = null;
    }

    const message = error?.status ?? "API request failed";

    return new ApiException(message, statusCode, error);
  }
}

export interface BinaryResponse {
  contentType: string;
  body: Uint8Array;
}
