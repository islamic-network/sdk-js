import type { HttpClient } from "../http/http-client";
import type { AsmaAlHusnaListResponse } from "./types";
import type { AsmaAlHusnaAllRequest, AsmaAlHusnaByNumberRequest } from "./requests";

export class AsmaAlHusnaClient {
  constructor(private readonly http: HttpClient) {}

  all(request: AsmaAlHusnaAllRequest): Promise<AsmaAlHusnaListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  byNumber(request: AsmaAlHusnaByNumberRequest): Promise<AsmaAlHusnaListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
}
