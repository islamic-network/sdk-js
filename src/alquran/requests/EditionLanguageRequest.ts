import { ContentEncoding } from "../enums";

export class EditionLanguageRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly language: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/language/${this.language}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
