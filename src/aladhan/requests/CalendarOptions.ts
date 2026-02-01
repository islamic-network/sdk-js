import type { QueryParams } from "../../http/types";
import { CalendarMethod, ContentEncoding } from "../enums";

export class CalendarOptions {
  readonly calendarMethod?: CalendarMethod | null;
  readonly adjustment?: number | null;
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(params: {
    calendarMethod?: CalendarMethod | null;
    adjustment?: number | null;
    acceptEncoding?: ContentEncoding | null;
  } = {}) {
    this.calendarMethod = params.calendarMethod ?? null;
    this.adjustment = params.adjustment ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.calendarMethod !== null && this.calendarMethod !== undefined) {
      query.calendarMethod = this.calendarMethod;
    }
    if (this.adjustment !== null && this.adjustment !== undefined) {
      query.adjustment = this.adjustment;
    }

    return query;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
