import { ContentEncoding } from "../enums";

export class QiblaDirectionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly latitude: number, readonly longitude: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/qibla/${this.latitude}/${this.longitude}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
