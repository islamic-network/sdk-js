import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import { SajdaByEditionRequest, SajdaRequest } from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran sajda", () => {
  it(
    "sajda default",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.sajda(new SajdaRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "sajda by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.sajdaByEdition(new SajdaByEditionRequest("quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );
});
