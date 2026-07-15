export class QuoteRequest {
  /** @param id The public numeric quote id. */
  constructor(readonly id: number) {}

  path(): string {
    return `/quotes/${this.id}`;
  }
}
