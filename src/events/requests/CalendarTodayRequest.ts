import type { QueryParams } from "../../http/types";

export class CalendarTodayRequest {
  /** @param date Optional Gregorian date as `DD-MM-YYYY`; defaults to the server's UTC date. */
  constructor(readonly date: string | null = null) {}

  path(): string {
    return "/calendar/today";
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.date) {
      query.date = this.date;
    }

    return query;
  }
}
