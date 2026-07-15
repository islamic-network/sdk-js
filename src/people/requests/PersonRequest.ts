export class PersonRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/people/${encodeURIComponent(this.slug)}`;
  }
}
