export class StoryRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/stories/${encodeURIComponent(this.slug)}`;
  }
}
