import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import { QuranByEditionRequest, QuranRequest } from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran quran", () => {
  it(
    "quran default edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.quran(new QuranRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.surahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "quran by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.quranByEdition(new QuranByEditionRequest("quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.surahs.length).toBeGreaterThan(0);
    },
    timeout
  );
});
