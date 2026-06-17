import { ContentEncoding } from "../enums";

export class AyahByNumberEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  /**
   * @param number  Global ayah number (1–6236) OR a sūrah-ayah reference
   *                such as `"2:255"`. Both forms are accepted by the
   *                upstream endpoint.
   * @param edition Edition identifier, e.g. `"quran-uthmani"` or `"en.sahih"`.
   */
  constructor(readonly number: number | string, readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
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
