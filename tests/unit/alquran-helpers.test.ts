import { afterEach, describe, expect, it, vi } from "vitest";
import { AlQuranClient } from "../../src/index";
import { highlightRanges } from "../../src/alquran/alquran-client";

/**
 * Tests for the new convenience helpers — `surahListWithMeta`,
 * `searchEnriched`, and the `highlightRanges` utility.
 */

type FetchMock = ReturnType<typeof vi.fn>;

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

function urlMatching(re: RegExp) {
  return (input: RequestInfo | URL) => {
    const u = typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
    return re.test(u);
  };
}

describe("highlightRanges", () => {
  it("finds case-insensitive matches", () => {
    // Two occurrences of "mercy" — one capitalised, one lowercase.
    expect(highlightRanges("Mercy upon mercy, all praise", "mercy")).toEqual([
      [0, 5],
      [11, 16],
    ]);
  });

  it("returns [] when query empty", () => {
    expect(highlightRanges("anything", "")).toEqual([]);
  });

  it("returns [] when no match", () => {
    expect(highlightRanges("the path", "mercy")).toEqual([]);
  });

  it("does not overlap matches", () => {
    expect(highlightRanges("aaaa", "aa")).toEqual([
      [0, 2],
      [2, 4],
    ]);
  });
});

describe("surahListWithMeta", () => {
  afterEach(() => vi.restoreAllMocks());

  it("joins /surah and /meta to enrich each entry", async () => {
    const surahPayload = {
      code: 200,
      status: "OK",
      data: [
        { number: 1, name: "ٱلْفَاتِحَة", englishName: "Al-Fatiha", numberOfAyahs: 7 },
        { number: 2, name: "ٱلْبَقَرَة", englishName: "Al-Baqarah", numberOfAyahs: 286 },
      ],
    };
    const metaPayload = {
      code: 200,
      status: "OK",
      data: {
        ayahs: { count: 6236 },
        surahs: {
          count: 2,
          references: [
            { number: 1, name: "X", englishName: "Al-Fatiha", englishNameTranslation: "Opening", numberOfAyahs: 7, revelationType: "Meccan" },
            { number: 2, name: "X", englishName: "Al-Baqarah", englishNameTranslation: "Cow", numberOfAyahs: 286, revelationType: "Medinan" },
          ],
        },
        pages: {
          count: 2,
          references: [
            { surah: 1, ayah: 1 },
            { surah: 2, ayah: 1 },
          ],
        },
        sajdas: { count: 0, references: [] },
        rukus: { count: 0, references: [] },
        manzils: { count: 0, references: [] },
        hizbQuarters: { count: 0, references: [] },
        juzs: { count: 0, references: [] },
      },
    };

    const fetch: FetchMock = vi.fn(async (input: RequestInfo | URL) => {
      if (urlMatching(/\/surah\b/)(input) && !urlMatching(/\/surah\/\d/)(input)) {
        return jsonResponse(surahPayload);
      }
      if (urlMatching(/\/meta\b/)(input)) {
        return jsonResponse(metaPayload);
      }
      throw new Error("unexpected URL: " + String(input));
    });

    const client = AlQuranClient.create({ fetch });
    const res = await client.surahListWithMeta();

    expect(res.data).toHaveLength(2);
    expect(res.data[0]).toMatchObject({
      number: 1,
      firstPage: 1,
      firstAyahGlobalNumber: 1,
    });
    expect(res.data[1]).toMatchObject({
      number: 2,
      firstPage: 2,
      firstAyahGlobalNumber: 8, // 7 ayahs of Al-Fātiḥa before
    });
  });
});

describe("searchEnriched", () => {
  afterEach(() => vi.restoreAllMocks());

  it("populates highlights and Arabic counterpart for each match", async () => {
    const searchPayload = {
      code: 200,
      status: "OK",
      data: {
        count: 1,
        matches: [
          {
            number: 14,
            text: "the path of those upon whom You have bestowed favor",
            edition: { identifier: "en.sahih", language: "en", name: "Sahih Intl", englishName: "Sahih Intl", type: "translation" },
            surah: { number: 1, name: "ٱلْفَاتِحَة", englishName: "Al-Fatiha" },
            numberInSurah: 7,
            sajda: false,
          },
        ],
      },
    };
    const ayahArabicPayload = {
      code: 200,
      status: "OK",
      data: {
        number: 14,
        text: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",
        numberInSurah: 7,
        juz: 1,
        manzil: 1,
        page: 1,
        ruku: 1,
        hizbQuarter: 1,
        sajda: false,
        audioSecondary: [],
      },
    };

    const fetch: FetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const u = typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
      if (/\/search\//.test(u)) return jsonResponse(searchPayload);
      if (/\/ayah\/14\/quran-uthmani/.test(u)) return jsonResponse(ayahArabicPayload);
      throw new Error("unexpected URL: " + u);
    });

    const client = AlQuranClient.create({ fetch });
    const res = await client.searchEnriched("path");

    expect(res.data.matches).toHaveLength(1);
    const m = res.data.matches[0];
    expect(m.highlights).toEqual([[4, 8]]);          // "path" found at 4..8
    expect(m.arabic).toBe(ayahArabicPayload.data.text);
  });

  it("skips Arabic fetches when includeArabic: false", async () => {
    const searchPayload = {
      code: 200,
      status: "OK",
      data: {
        count: 1,
        matches: [
          {
            number: 14,
            text: "the path of those",
            edition: { identifier: "en.sahih", language: "en", name: "Sahih Intl", englishName: "Sahih Intl", type: "translation" },
            surah: { number: 1, name: "ٱلْفَاتِحَة", englishName: "Al-Fatiha" },
            numberInSurah: 7,
            sajda: false,
          },
        ],
      },
    };

    let arabicFetchCalls = 0;
    const fetch: FetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const u = typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
      if (/\/search\//.test(u)) return jsonResponse(searchPayload);
      if (/\/ayah\/.*quran-uthmani/.test(u)) {
        arabicFetchCalls++;
        return jsonResponse({ code: 200, status: "OK", data: { text: "X", numberInSurah: 0, number: 0, juz: 0, manzil: 0, page: 0, ruku: 0, hizbQuarter: 0, sajda: false, audioSecondary: [] } });
      }
      throw new Error("unexpected URL: " + u);
    });

    const client = AlQuranClient.create({ fetch });
    const res = await client.searchEnriched("path", { includeArabic: false });

    expect(arabicFetchCalls).toBe(0);
    expect(res.data.matches[0].arabic).toBeUndefined();
    expect(res.data.matches[0].highlights).toEqual([[4, 8]]);
  });
});
