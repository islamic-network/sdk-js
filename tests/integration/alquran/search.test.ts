import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import { SearchRequest, SearchSurahLanguageRequest, SearchSurahRequest } from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran search", () => {
  it(
    "search all English",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.search(new SearchRequest("Path"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.count).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "search surah",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.searchBySurah(new SearchSurahRequest("Path", "1"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.count).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "search surah language",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.searchBySurahLanguage(
        new SearchSurahLanguageRequest("Path", "1", "en.sahih")
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.count).toBeGreaterThan(0);
    },
    timeout
  );
});
