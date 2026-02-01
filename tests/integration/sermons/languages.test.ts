import { describe, expect, it } from "vitest";
import { SermonsClient } from "../../../src/index";
import { LanguagesRequest } from "../../../src/sermons/requests";

const timeout = 20000;

describe("Sermons languages", () => {
  it(
    "languages",
    async () => {
      const client = SermonsClient.create();
      const languages = await client.languages(new LanguagesRequest());

      expect(languages.length).toBeGreaterThan(0);
      expect(languages[0]?.code).toBeTruthy();
    },
    timeout
  );
});
