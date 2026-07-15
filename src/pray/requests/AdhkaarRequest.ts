export class AdhkaarRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/adhkaars/${encodeURIComponent(this.slug)}`;
  }
}
