export class SalaatRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/salaats/${encodeURIComponent(this.slug)}`;
  }
}
