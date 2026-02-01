import { describe, expect, it } from "vitest";
import { SermonsClient } from "../../../src/index";
import { SourcesRequest } from "../../../src/sermons/requests";

const timeout = 20000;

describe("Sermons sources", () => {
  it(
    "sources",
    async () => {
      const client = SermonsClient.create();
      const sources = await client.sources(new SourcesRequest());

      expect(sources.length).toBeGreaterThan(0);
      expect(sources[0]?.handle).toBeTruthy();
    },
    timeout
  );
});
