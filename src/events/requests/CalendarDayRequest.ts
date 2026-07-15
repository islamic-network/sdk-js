export class CalendarDayRequest {
  /**
   * @param month Hijri month number, 1–12.
   * @param day Hijri day of month, 1–30.
   */
  constructor(readonly month: number, readonly day: number) {}

  path(): string {
    return `/calendar/${this.month}/${this.day}`;
  }
}
