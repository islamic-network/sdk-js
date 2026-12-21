import { ContentEncoding } from "../enums";

export class SearchSurahRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly query: string, readonly surahNumber: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${encodeURIComponent(this.query)}/${this.surahNumber}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
