export class CalendarMonthRequest {
  /** @param month Hijri month number, 1–12. */
  constructor(readonly month: number) {}

  path(): string {
    return `/calendar/${this.month}`;
  }
}
