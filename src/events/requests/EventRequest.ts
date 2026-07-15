export class EventRequest {
  constructor(readonly slug: string) {}

  path(): string {
    return `/events/${encodeURIComponent(this.slug)}`;
  }
}
