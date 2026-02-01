import { ContentEncoding } from "../enums";

export class IslamicYearFromGregorianForRamadanRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly year: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/islamicYearFromGregorianForRamadan/${this.year}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
