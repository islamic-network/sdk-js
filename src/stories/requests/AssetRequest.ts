export class AssetRequest {
  /** @param id The immutable Directus asset id (uuid). */
  constructor(readonly id: string) {}

  path(): string {
    return `/assets/${encodeURIComponent(this.id)}`;
  }
}
