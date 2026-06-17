import type { ApiError } from "./types";

/**
 * Thrown by every SDK call when the upstream API returns a non-2xx response.
 *
 * Catch via `instanceof ApiException` and read the public fields:
 *   • `statusCode`  — the HTTP status (e.g. 404, 429, 500)
 *   • `error.code`  — the upstream API's error code (often mirrors statusCode)
 *   • `error.status` — short human-readable status (e.g. "Not Found")
 *   • `error.data`  — the upstream's payload; usually a string explaining
 *                     what failed, occasionally an object with field-level
 *                     details
 *
 * @example
 *   import { AlQuranClient, ApiException } from "@islamicnetwork/sdk";
 *
 *   const client = AlQuranClient.create();
 *
 *   try {
 *     await client.surah(999); // out-of-range
 *   } catch (e) {
 *     if (e instanceof ApiException) {
 *       if (e.statusCode === 404) {
 *         // surah doesn't exist
 *       } else if (e.statusCode === 429) {
 *         // rate-limited — back off and retry
 *       }
 *       console.error(e.error?.status, e.error?.data);
 *     } else {
 *       throw e;
 *     }
 *   }
 */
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
