import { ContentEncoding } from "../enums";

export class AyahByNumberRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
