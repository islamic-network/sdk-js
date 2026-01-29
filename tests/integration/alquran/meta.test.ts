import { describe, expect, it } from "vitest";
import { AlQuranClient } from "../../../src/index";
import { MetaRequest } from "../../../src/alquran/requests";

const timeout = 20000;

describe("AlQuran meta", () => {
  it(
    "meta",
    async () => {
      const client = AlQuranClient.create();
      const response = await client.meta(new MetaRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.ayahs.count).toBe(6236);
      expect(response.data.surahs.count).toBe(114);
    },
    timeout
  );
});
