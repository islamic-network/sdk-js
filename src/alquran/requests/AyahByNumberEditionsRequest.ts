import { ContentEncoding } from "../enums";

export class AyahByNumberEditionsRequest {
  readonly editions: string[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, editions: string[], acceptEncoding: ContentEncoding | null = null) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }

    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}/editions/${this.editions.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
