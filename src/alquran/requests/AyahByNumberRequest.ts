import { ContentEncoding } from "../enums";

export class AyahByNumberRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  /**
   * @param number Either a global ayah number (1–6236) or a sūrah-ayah
   *               reference such as `"2:255"`. Both forms are accepted by
   *               the upstream endpoint.
   */
  constructor(readonly number: number | string, acceptEncoding: ContentEncoding | null = null) {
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
