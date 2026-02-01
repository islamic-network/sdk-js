import { describe, expect, it } from "vitest";
import { BoycottIsraeliClient } from "../../../src/index";
import { CompaniesRequest, CompanyRequest, PaginationOptions } from "../../../src/boycott-israeli/requests";

const timeout = 20000;

describe("Boycott Israeli companies", () => {
  it(
    "companies",
    async () => {
      const client = BoycottIsraeliClient.create();
      const response = await client.companies(new CompaniesRequest(new PaginationOptions({ limit: 2 })));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
    },
    timeout
  );

  it(
    "company by id",
    async () => {
      const client = BoycottIsraeliClient.create();
      const companies = await client.companies(new CompaniesRequest(new PaginationOptions({ limit: 1 })));

      expect(companies.data.length).toBeGreaterThan(0);

      const id = companies.data[0]?.id;
      expect(id).toBeTruthy();

      const response = await client.company(new CompanyRequest(id as string));

      expect(response.code).toBe(200);
      expect(response.status).toBe("OK");
      expect(response.data.length).toBeGreaterThan(0);
      expect(response.data[0]?.id).toBe(id);
    },
    timeout
  );
});
