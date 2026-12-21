import { describe, expect, it } from "vitest";
import { SearchRequest } from "../../src/alquran/requests/SearchRequest";
import { SearchSurahRequest } from "../../src/alquran/requests/SearchSurahRequest";
import { SearchSurahLanguageRequest } from "../../src/alquran/requests/SearchSurahLanguageRequest";
import { buildUrl } from "../../src/utils/http";

describe("AlQuran search request path encoding", () => {
  it("encodes reserved URL characters in SearchRequest query", () => {
    const req = new SearchRequest("faith? #1/2");
    const url = new URL(buildUrl("https://api.alquran.cloud/v1", req.path()));
    expect(url.pathname).toBe("/v1/search/faith%3F%20%231%2F2/all");
    expect(url.search).toBe("");
    expect(url.hash).toBe("");
  });

  it("encodes reserved URL characters in SearchSurahRequest query", () => {
    const req = new SearchSurahRequest("100% mercy?", 1);
    const url = new URL(buildUrl("https://api.alquran.cloud/v1", req.path()));
    expect(url.pathname).toBe("/v1/search/100%25%20mercy%3F/1");
    expect(url.search).toBe("");
  });

  it("encodes reserved URL characters in SearchSurahLanguageRequest query and language", () => {
    const req = new SearchSurahLanguageRequest("a/b#c", 2, "en");
    const url = new URL(buildUrl("https://api.alquran.cloud/v1", req.path()));
    expect(url.pathname).toBe("/v1/search/a%2Fb%23c/2/en");
    expect(url.hash).toBe("");
  });
});
