import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import { SurahByEditionRequest, SurahByEditionsRequest, SurahListRequest, SurahRequest } from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran surah", () => {
  it(
    "surah list",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.surahList(new SurahListRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBe(114);
    },
    timeout
  );

  it(
    "surah",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.surah(new SurahRequest(1));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.number).toBe(1);
    },
    timeout
  );

  it(
    "surah by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.surahByEdition(new SurahByEditionRequest(1, "quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.edition.identifier).toBe("quran-uthmani-quran-academy");
    },
    timeout
  );

  it(
    "surah by editions",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.surahByEditions(
        new SurahByEditionsRequest(1, ["quran-uthmani-quran-academy", "quran-simple"])
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBe(2);
    },
    timeout
  );
});
