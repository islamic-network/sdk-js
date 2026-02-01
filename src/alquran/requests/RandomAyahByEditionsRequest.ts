import { ContentEncoding } from "../enums";

export class RandomAyahByEditionsRequest {
  readonly editions: string[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(editions: string[], acceptEncoding: ContentEncoding | null = null) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }

    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/random/editions/${this.editions.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
