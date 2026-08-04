import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { DeleteSaveResponse, OneApp, SaveResponse, SavesResponse } from "./types";
import type {
  DeleteSaveRequest,
  ListSavesRequest,
  MergeSavesRequest,
  PutSaveRequest
} from "./requests";

/**
 * Supplies the current Keycloak access token. Called before EVERY request,
 * so a provider backed by an OIDC library always sends a fresh token.
 */
export type TokenProvider = () => string | Promise<string>;

export interface OneClientOptions extends ClientOptions {
  /**
   * The Bearer token for `id.mamluk.net` (realm `mamluk`) — a raw access
   * token, or a provider called before every request. Every endpoint
   * requires one; the token's `sub` claim is whose saves you operate on.
   */
  token?: string | TokenProvider;
}

/**
 * Client for one.api.islamic.network — authenticated per-user saves/sync
 * across the islamic.network apps (quran, pray, quotes).
 *
 * Unlike the read-only content clients this one authenticates every call:
 * pass `token` to {@link OneClient.create}. A 401 means no token was sent;
 * an expired, malformed or invalidly-signed token answers 400; a 503 means
 * the saves store is temporarily unreachable — retry with backoff.
 */
export class OneClient {
  static readonly DEFAULT_BASE_URL = "https://one.api.islamic.network/v1";

  constructor(private readonly http: HttpClient, private readonly token?: string | TokenProvider) {}

  static create(options: OneClientOptions = {}): OneClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? OneClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new OneClient(http, options.token);
  }

  /** Async factory mirroring {@link OneClient.create}. */
  static async createAsync(options: OneClientOptions = {}): Promise<OneClient> {
    return OneClient.create(options);
  }

  /** `GET /{app}/saves[?type=]` — your saves for the app, newest first. */
  async saves<A extends OneApp>(request: ListSavesRequest<A>): Promise<SavesResponse> {
    return this.http.requestJson("GET", request.path(), request.toQuery(), await this.bearer());
  }

  /**
   * `PUT /{app}/saves/{type}/{ref}` — idempotent upsert. The envelope's
   * `code` is 201 when the save was created, 200 when its payload was
   * replaced (`createdAt` preserved).
   */
  async save<A extends OneApp>(request: PutSaveRequest<A>): Promise<SaveResponse> {
    return this.http.requestJson("PUT", request.path(), {}, await this.bearer(), request.body());
  }

  /** `DELETE /{app}/saves/{type}/{ref}` — idempotent; 200 either way. */
  async unsave<A extends OneApp>(request: DeleteSaveRequest<A>): Promise<DeleteSaveResponse> {
    return this.http.requestJson("DELETE", request.path(), {}, await this.bearer());
  }

  /**
   * `POST /{app}/saves/merge` — the sign-in sync: send your locally-held
   * saves (max 200, validated all-or-nothing); the server keeps what it
   * already holds (server wins) and creates the rest. Replace your local
   * store with the returned authoritative list.
   */
  async merge<A extends OneApp>(request: MergeSavesRequest<A>): Promise<SavesResponse> {
    return this.http.requestJson("POST", request.path(), {}, await this.bearer(), request.body());
  }

  private async bearer(): Promise<Record<string, string>> {
    if (!this.token) {
      throw new Error(
        "OneClient requires a token — pass `token` (an access token or a provider) to create()."
      );
    }

    const value = typeof this.token === "function" ? await this.token() : this.token;

    return { Authorization: `Bearer ${value}` };
  }
}
