import { ContentEncoding } from "../enums";

export class RandomAyahByEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/random/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
