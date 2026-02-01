import { ContentEncoding } from "../enums";

export class SearchSurahLanguageRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(
    readonly query: string,
    readonly surahNumber: number,
    readonly language: string,
    acceptEncoding: ContentEncoding | null = null
  ) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${this.query}/${this.surahNumber}/${this.language}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
