import { ContentEncoding } from "../enums";

export class AyahByNumberEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
