import { ContentEncoding } from "../enums";

export class HijriHolidaysRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly day: number, readonly month: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/hijriHolidays/${this.day}/${this.month}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
