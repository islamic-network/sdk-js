import { ContentEncoding } from "../enums";

export class EditionFormatsRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/edition/format";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
