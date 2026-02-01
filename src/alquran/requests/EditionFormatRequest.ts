import { ContentEncoding } from "../enums";

export class EditionFormatRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly format: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/format/${this.format}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
