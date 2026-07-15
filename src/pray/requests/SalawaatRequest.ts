export class SalawaatRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/salawaats/${encodeURIComponent(this.slug)}`;
  }
}
