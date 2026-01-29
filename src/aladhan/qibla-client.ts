import type { HttpClient } from "../http/http-client";
import type { BinaryResponse } from "../http/http-client";
import type { QiblaDirectionResponse } from "./types";
import type { QiblaCompassRequest, QiblaDirectionRequest } from "./requests";

export class QiblaClient {
  constructor(private readonly http: HttpClient) {}

  direction(request: QiblaDirectionRequest): Promise<QiblaDirectionResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  async compass(request: QiblaCompassRequest): Promise<BinaryResponse> {
    return this.http.getBinary(request.path(), {}, request.toHeaders());
  }
}
