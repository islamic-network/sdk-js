import { describe, expect, it } from "vitest";
import { AlAdhanEnums, AlAdhanRequests, AlQuranEnums, AlQuranRequests } from "../../src/index";

const { PrayerTimesOptions } = AlAdhanRequests;
const { SectionOptions } = AlQuranRequests;

describe("request options", () => {
  it("PrayerTimesOptions sets headers", () => {
    const options = new PrayerTimesOptions({ acceptEncoding: AlAdhanEnums.ContentEncoding.GZIP });

    expect(options.toHeaders()).toEqual({ "Accept-Encoding": "gzip" });
  });

  it("PrayerTimesOptions sends geocoding credentials as a pair", () => {
    const options = new PrayerTimesOptions({
      geocodingProvider: AlAdhanEnums.GeocodingProvider.HERE,
      geocodingKey: "my-here-key"
    });

    expect(options.toQuery()).toEqual({
      geocodingProvider: "here",
      geocodingKey: "my-here-key"
    });
  });

  // The API answers 400 to a provider without a key, so sending half a pair
  // would only turn a caller's mistake into a failed request.
  it("PrayerTimesOptions omits half a geocoding pair", () => {
    expect(
      new PrayerTimesOptions({ geocodingProvider: AlAdhanEnums.GeocodingProvider.GOOGLE }).toQuery()
    ).toEqual({});
    expect(new PrayerTimesOptions({ geocodingKey: "orphan-key" }).toQuery()).toEqual({});
    expect(new PrayerTimesOptions().toQuery()).toEqual({});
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
