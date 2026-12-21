import { ContentEncoding } from "../enums";

export class SearchRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly query: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${encodeURIComponent(this.query)}/all`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
