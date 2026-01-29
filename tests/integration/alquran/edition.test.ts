import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import {
  EditionFormatRequest,
  EditionFormatsRequest,
  EditionLanguageRequest,
  EditionLanguagesRequest,
  EditionListRequest,
  EditionTypeRequest,
  EditionTypesRequest
} from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran editions", () => {
  it(
    "edition list",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editions(new EditionListRequest(null, "text", "en"));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "edition types",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionTypes(new EditionTypesRequest());

      expect(response.code).toBe(200);
      expect(response.data).toContain("quran");
    },
    timeout
  );

  it(
    "editions by type",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionsByType(new EditionTypeRequest("quran"));

      expect(response.code).toBe(200);
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "edition formats",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionFormats(new EditionFormatsRequest());

      expect(response.code).toBe(200);
      expect(response.data).toContain("text");
    },
    timeout
  );

  it(
    "editions by format",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionsByFormat(new EditionFormatRequest("text"));

      expect(response.code).toBe(200);
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "edition languages",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionLanguages(new EditionLanguagesRequest());

      expect(response.code).toBe(200);
      expect(response.data).toContain("en");
    },
    timeout
  );

  it(
    "editions by language",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.editionsByLanguage(new EditionLanguageRequest("en"));

      expect(response.code).toBe(200);
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );
});
