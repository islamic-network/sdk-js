import { ContentEncoding } from "../enums";

export class SurahListRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/surah";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
