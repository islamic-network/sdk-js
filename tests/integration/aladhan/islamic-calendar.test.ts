import { describe, expect, it } from "vitest";
import { AlAdhanClient } from "../../../src/index";
import {
  GToHRequest,
  HToGRequest,
  GToHCalendarRequest,
  NextHijriHolidayRequest,
  IslamicHolidaysByHijriYearRequest
} from "../../../src/aladhan/requests";

const timeout = 20000;

describe("AlAdhan islamic calendar", () => {
  it(
    "gregorian to hijri date",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.islamicCalendar().gToH(new GToHRequest("01-01-2025"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.gregorian.date).toBe("01-01-2025");
      expect(response.data.hijri.date).toBeTruthy();
    },
    timeout
  );

  it(
    "hijri to gregorian date",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.islamicCalendar().hToG(new HToGRequest("01-07-1446"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.hijri.date).toBe("01-07-1446");
    },
    timeout
  );

  it(
    "gregorian to hijri calendar",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.islamicCalendar().gToHCalendar(new GToHCalendarRequest(1, 2025));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "next hijri holiday",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.islamicCalendar().nextHijriHoliday(new NextHijriHolidayRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.hijri.date).toBeTruthy();
    },
    timeout
  );

  it(
    "islamic holidays by hijri year",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client
        .islamicCalendar()
        .islamicHolidaysByHijriYear(new IslamicHolidaysByHijriYearRequest(1446));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "meta endpoints",
    async () => {
      const client = AlAdhanClient.create();
      const year = await client.islamicCalendar().currentIslamicYear();
      const month = await client.islamicCalendar().currentIslamicMonth();
      const methods = await client.islamicCalendar().methods();

      expect(year.code).toBe(200);
      expect(month.code).toBe(200);
      expect(methods.code).toBe(200);
      expect(methods.data.length).toBeGreaterThan(0);
    },
    timeout
  );
});
