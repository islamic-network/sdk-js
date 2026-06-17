import { ContentEncoding } from "../enums";

export class AyahByNumberEditionsRequest {
  readonly editions: string[];
  readonly acceptEncoding?: ContentEncoding | null;

  /**
   * @param number   Global ayah number (1–6236) OR a sūrah-ayah reference
   *                 such as `"2:255"`. Both forms are accepted upstream.
   * @param editions Edition identifiers; at least one is required.
   */
  constructor(readonly number: number | string, editions: string[], acceptEncoding: ContentEncoding | null = null) {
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
