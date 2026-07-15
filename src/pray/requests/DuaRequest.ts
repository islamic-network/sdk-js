export class DuaRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/duas/${encodeURIComponent(this.slug)}`;
  }
}
