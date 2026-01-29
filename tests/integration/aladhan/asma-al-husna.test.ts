import { describe, expect, it } from "vitest";
import { AlAdhanClient } from "../../../src/index";
import { AsmaAlHusnaAllRequest, AsmaAlHusnaByNumberRequest } from "../../../src/aladhan/requests";

const timeout = 20000;

describe("AlAdhan asma al husna", () => {
  it(
    "all names",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.asmaAlHusna().all(new AsmaAlHusnaAllRequest());

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(90);
    },
    timeout
  );

  it(
    "names by number",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.asmaAlHusna().byNumber(new AsmaAlHusnaByNumberRequest([1, 2, 3]));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data[0]?.number).toBe(1);
    },
    timeout
  );
});
