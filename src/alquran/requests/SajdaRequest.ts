import { ContentEncoding } from "../enums";

export class SajdaRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/sajda";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
