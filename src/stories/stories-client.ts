import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type { BinaryResponse } from "../http/types";
import type { StoriesResponse, StoriesSearchResponse, StoryResponse, TagsResponse } from "./types";
import type { AssetRequest, SearchRequest, StoriesRequest, StoryRequest, TagsRequest } from "./requests";

export class StoriesClient {
  static readonly DEFAULT_BASE_URL = "https://stories.api.islamic.network/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): StoriesClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? StoriesClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new StoriesClient(http);
  }

  /** Async factory mirroring {@link StoriesClient.create}. */
  static async createAsync(options: ClientOptions = {}): Promise<StoriesClient> {
    return StoriesClient.create(options);
  }

  /** `GET /stories` — paginated summaries (no body), newest first; filter with `?tag=` / `?person=`. */
  stories(request: StoriesRequest): Promise<StoriesResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /stories/{slug}` — the full story with body. */
  story(request: StoryRequest): Promise<StoryResponse> {
    return this.http.getJson(request.path());
  }

  /** `GET /tags` — the topic tags used by stories, with counts. */
  tags(request: TagsRequest): Promise<TagsResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }

  /** `GET /assets/{id}` — the story artwork as binary image data. */
  asset(request: AssetRequest): Promise<BinaryResponse> {
    return this.http.getBinary(request.path());
  }

  /** `GET /search?q=` — diacritic-folded search across titles, descriptions, bodies, sources and tags. */
  search(request: SearchRequest): Promise<StoriesSearchResponse> {
    return this.http.getJson(request.path(), request.toQuery());
  }
}
