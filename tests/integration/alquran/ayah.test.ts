import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import {
  AyahByNumberEditionRequest,
  AyahByNumberEditionsRequest,
  AyahByNumberRequest,
  RandomAyahByEditionRequest,
  RandomAyahByEditionsRequest,
  RandomAyahRequest
} from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran ayah", () => {
  it(
    "random ayah",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.randomAyah(new RandomAyahRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.number).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "random ayah by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.randomAyahByEdition(
        new RandomAyahByEditionRequest("quran-uthmani-quran-academy")
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.edition?.identifier).toBe("quran-uthmani-quran-academy");
    },
    timeout
  );

  it(
    "random ayah by editions",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.randomAyahByEditions(
        new RandomAyahByEditionsRequest(["quran-uthmani-quran-academy", "quran-simple"])
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBe(2);
    },
    timeout
  );

  it(
    "ayah by number",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.ayahByNumber(new AyahByNumberRequest(5));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.number).toBe(5);
    },
    timeout
  );

  it(
    "ayah by number edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.ayahByNumberEdition(
        new AyahByNumberEditionRequest(5, "quran-uthmani-quran-academy")
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.edition?.identifier).toBe("quran-uthmani-quran-academy");
    },
    timeout
  );

  it(
    "ayah by number editions",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.ayahByNumberEditions(
        new AyahByNumberEditionsRequest(5, ["quran-uthmani-quran-academy", "quran-simple"])
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBe(2);
    },
    timeout
  );
});
