import { describe, expect, it } from "vitest";
import { AlAdhanClient } from "../../../src/index";
import { QiblaCompassRequest, QiblaDirectionRequest } from "../../../src/aladhan/requests";

const timeout = 20000;

describe("AlAdhan qibla", () => {
  it(
    "qibla direction",
    async () => {
      const client = AlAdhanClient.create();
      const response = await client.qibla().direction(new QiblaDirectionRequest(19.071017570421, 72.838622286762));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.direction).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "qibla compass",
    async () => {
      const client = AlAdhanClient.create();
      const image = await client.qibla().compass(new QiblaCompassRequest(19.071017570421, 72.838622286762));

      expect(image.body.length).toBeGreaterThan(0);
      expect(image.contentType).toContain("image/");
    },
    timeout
  );
});
