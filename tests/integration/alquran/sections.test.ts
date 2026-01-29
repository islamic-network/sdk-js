import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import {
  HizbQuarterByEditionRequest,
  HizbQuarterRequest,
  JuzByEditionRequest,
  JuzRequest,
  ManzilByEditionRequest,
  ManzilRequest,
  PageByEditionRequest,
  PageRequest,
  RukuByEditionRequest,
  RukuRequest
} from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran sections", () => {
  it(
    "hizb quarter",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.hizbQuarter(new HizbQuarterRequest(1));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "hizb quarter by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.hizbQuarterByEdition(
        new HizbQuarterByEditionRequest(1, "quran-uthmani-quran-academy")
      );

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "juz",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.juz(new JuzRequest(1));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "juz by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.juzByEdition(new JuzByEditionRequest(1, "quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "manzil",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.manzil(new ManzilRequest(1));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "manzil by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.manzilByEdition(new ManzilByEditionRequest(1, "quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "page",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.page(new PageRequest(1));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "page by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.pageByEdition(new PageByEditionRequest(1, "quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "ruku",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.ruku(new RukuRequest(1));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "ruku by edition",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.rukuByEdition(new RukuByEditionRequest(1, "quran-uthmani-quran-academy"));

      expect(response.code).toBe(200);
      expect(response.data.ayahs.length).toBeGreaterThan(0);
    },
    timeout
  );
});
