import { ContentEncoding } from "../enums";

export class EditionTypeRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly type: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/type/${this.type}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
