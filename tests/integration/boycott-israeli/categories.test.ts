import { describe, expect, it } from "vitest";
import { BoycottIsraeliClient } from "../../../src/index";
import { CategoriesRequest, CategoryCompaniesRequest, PaginationOptions } from "../../../src/boycott-israeli/requests";

const timeout = 20000;

describe("Boycott Israeli categories", () => {
  it(
    "categories",
    async () => {
      const client = BoycottIsraeliClient.create();
      const response = await client.categories(new CategoriesRequest(new PaginationOptions({ limit: 5 })));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "category companies",
    async () => {
      const client = BoycottIsraeliClient.create();
      const categories = await client.categories(new CategoriesRequest(new PaginationOptions({ limit: 1 })));

      expect(categories.data.length).toBeGreaterThan(0);

      const slug = categories.data[0]?.slug;
      expect(slug).toBeTruthy();

      const response = await client.categoryCompanies(
        new CategoryCompaniesRequest(slug as string, new PaginationOptions({ limit: 1 }))
      );

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );
});
