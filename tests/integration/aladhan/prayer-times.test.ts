import { describe, expect, it } from "vitest";
import { AlAdhanClient } from "../../../src/index";
import { PrayerTimesOptions, DailyPrayerTimesByCoordinatesRequest, NextPrayerByCoordinatesRequest, GregorianCalendarByCoordinatesMonthRequest, HijriCalendarByCoordinatesYearRequest } from "../../../src/aladhan/requests";

const timeout = 20000;

describe("AlAdhan prayer times", () => {
  it(
    "daily prayer times by coordinates",
    async () => {
      const client = AlAdhanClient.create();
      const request = new DailyPrayerTimesByCoordinatesRequest(
        "01-01-2025",
        51.5194682,
        -0.1360365,
        new PrayerTimesOptions()
      );

      const response = await client.prayerTimes().dailyByCoordinates(request);

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.timings.Fajr).toBeTruthy();
      expect(response.data.timings.Isha).toBeTruthy();
      expect(response.data.date.gregorian.date).toBe("01-01-2025");
    },
    timeout
  );

  it(
    "next prayer by coordinates",
    async () => {
      const client = AlAdhanClient.create();
      const request = new NextPrayerByCoordinatesRequest(
        "01-01-2025",
        51.5194682,
        -0.1360365,
        new PrayerTimesOptions()
      );

      const response = await client.prayerTimes().nextPrayerByCoordinates(request);

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(Object.keys(response.data.timings).length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "prayer calendar by coordinates month",
    async () => {
      const client = AlAdhanClient.create();
      const request = new GregorianCalendarByCoordinatesMonthRequest(
        2025,
        1,
        51.5194682,
        -0.1360365,
        new PrayerTimesOptions()
      );

      const response = await client.prayerTimes().gregorianCalendarByCoordinatesMonth(request);

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "prayer calendar by coordinates year",
    async () => {
      const client = AlAdhanClient.create();
      const request = new HijriCalendarByCoordinatesYearRequest(
        1446,
        51.5194682,
        -0.1360365,
        new PrayerTimesOptions()
      );

      const response = await client.prayerTimes().hijriCalendarByCoordinatesYear(request);

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(Object.keys(response.data).length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "prayer methods",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.prayerTimes().methods();

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data).toHaveProperty("MWL");
    },
    timeout
  );
});
