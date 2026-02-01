import { describe, expect, it } from "vitest";
import { SermonsClient } from "../../../src/index";
import { MonthSermonsRequest, SermonType, YearSermonsRequest } from "../../../src/sermons/requests";

const timeout = 20000;

describe("Sermons", () => {
  it(
    "year sermons",
    async () => {
      const client = SermonsClient.create();
      const months = await client.yearSermons(new YearSermonsRequest("uae-awqaf", 2021, SermonType.Friday));

      expect(months.length).toBeGreaterThan(0);
      expect(months[0]?.sermons.length).toBeGreaterThan(0);
      expect(months[0]?.sermons[0]?.type).toBe("friday");
    },
    timeout
  );

  it(
    "month sermons",
    async () => {
      const client = SermonsClient.create();
      const month = await client.monthSermons(new MonthSermonsRequest("uae-awqaf", 2021, 7, SermonType.Friday));

      expect(month.month.number).toBe("07");
      expect(month.sermons.length).toBeGreaterThan(0);
    },
    timeout
  );
});
