import { ContentEncoding } from "../enums";

export class RandomAyahRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/ayah/random";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
