import { describe, expect, it } from "vitest";
import { AlAdhanEnums, AlAdhanRequests, AlQuranEnums, AlQuranRequests } from "../../src/index";

const { PrayerTimesOptions } = AlAdhanRequests;
const { SectionOptions } = AlQuranRequests;

describe("request options", () => {
  it("PrayerTimesOptions sets headers", () => {
    const options = new PrayerTimesOptions({ acceptEncoding: AlAdhanEnums.ContentEncoding.GZIP });

    expect(options.toHeaders()).toEqual({ "Accept-Encoding": "gzip" });
  });

  it("SectionOptions sets query and headers", () => {
    const options = new SectionOptions({
      offset: 3,
      limit: 10,
      acceptEncoding: AlQuranEnums.ContentEncoding.ZSTD
    });

    expect(options.toQuery()).toEqual({ offset: 3, limit: 10 });
    expect(options.toHeaders()).toEqual({ "Accept-Encoding": "zstd" });
  });
});
