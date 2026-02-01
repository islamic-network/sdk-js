import { describe, expect, it } from "vitest";
import { BoycottIsraeliClient } from "../../../src/index";
import { PaginationOptions, SearchRequest } from "../../../src/boycott-israeli/requests";

const timeout = 20000;

describe("Boycott Israeli search", () => {
  it(
    "search",
    async () => {
      const client = BoycottIsraeliClient.create();
      const response = await client.search(new SearchRequest("food", new PaginationOptions({ limit: 2 })));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );
});
