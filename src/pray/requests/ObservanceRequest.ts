export class ObservanceRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/observances/${encodeURIComponent(this.slug)}`;
  }
}
