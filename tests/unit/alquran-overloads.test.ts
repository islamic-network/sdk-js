import { afterEach, describe, expect, it, vi } from "vitest";
import { AlQuranClient, AlQuranRequests } from "../../src/index";

/**
 * The new client surface accepts bare arguments alongside the existing
 * Request-class form. Both must hit the same upstream URL.
 */

type FetchMock = ReturnType<typeof vi.fn>;

function mockFetch(responseBody: object = { code: 200, status: "OK", data: null }): FetchMock {
  return vi.fn(async () =>
    new Response(JSON.stringify(responseBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }),
  );
}

function lastUrl(fetch: FetchMock): string {
  const call = fetch.mock.calls.at(-1);
  if (!call) throw new Error("fetch was not called");
  const input = call[0];
  return typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
}

describe("AlQuranClient — bare-arg overloads route to the same URL as Request-class form", () => {
  afterEach(() => vi.restoreAllMocks());

  it("surahByEditions: bare and request form hit the same path", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.surahByEditions(2, ["quran-uthmani", "en.sahih"]);
    const urlBare = lastUrl(fetch);

    await client.surahByEditions(
      new AlQuranRequests.SurahByEditionsRequest(2, ["quran-uthmani", "en.sahih"]),
    );
    const urlClass = lastUrl(fetch);

    expect(urlBare).toBe(urlClass);
    expect(urlBare).toContain("/surah/2/editions/quran-uthmani,en.sahih");
  });

  it("ayahByNumberEdition: bare form constructs the same URL", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.ayahByNumberEdition(334, "en.sahih");
    const urlNumber = lastUrl(fetch);

    await client.ayahByNumberEdition(
      new AlQuranRequests.AyahByNumberEditionRequest(334, "en.sahih"),
    );
    const urlClass = lastUrl(fetch);

    expect(urlNumber).toBe(urlClass);
    expect(urlNumber).toContain("/ayah/334/en.sahih");
  });

  it("juzByEdition: bare form constructs the same URL", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.juzByEdition(1, "quran-uthmani");
    expect(lastUrl(fetch)).toContain("/juz/1/quran-uthmani");
  });

  it("pageByEdition: bare form constructs the same URL", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.pageByEdition(2, "quran-uthmani");
    expect(lastUrl(fetch)).toContain("/page/2/quran-uthmani");
  });

  it("search: bare form constructs the same URL", async () => {
    const fetch = mockFetch({ code: 200, status: "OK", data: { count: 0, matches: [] } });
    const client = AlQuranClient.create({ fetch });

    await client.search("mercy");
    expect(lastUrl(fetch)).toContain("/search/mercy/all");
  });

  it("editions: no-arg form fetches /edition", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.editions();
    expect(lastUrl(fetch)).toContain("/edition");
  });
});

describe("AyahByNumber* requests accept number OR \"S:A\" string", () => {
  afterEach(() => vi.restoreAllMocks());

  it("ayahByNumberEdition with \"2:255\" string", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.ayahByNumberEdition("2:255", "en.sahih");
    expect(lastUrl(fetch)).toContain("/ayah/2:255/en.sahih");
  });

  it("ayahByNumberEdition with bare integer", async () => {
    const fetch = mockFetch();
    const client = AlQuranClient.create({ fetch });

    await client.ayahByNumberEdition(262, "en.sahih");
    expect(lastUrl(fetch)).toContain("/ayah/262/en.sahih");
  });

  it("ayahByNumberEditions with \"2:255\" string", async () => {
    const fetch = mockFetch({ code: 200, status: "OK", data: [] });
    const client = AlQuranClient.create({ fetch });

    await client.ayahByNumberEditions("2:255", ["quran-uthmani", "en.sahih"]);
    expect(lastUrl(fetch)).toContain("/ayah/2:255/editions/quran-uthmani,en.sahih");
  });
});

describe("createAsync", () => {
  it("returns an AlQuranClient instance", async () => {
    const client = await AlQuranClient.createAsync();
    expect(client).toBeInstanceOf(AlQuranClient);
  });

  it("honours options like the sync factory", async () => {
    const fetch = mockFetch();
    const client = await AlQuranClient.createAsync({ fetch });
    await client.editions();
    expect(fetch).toHaveBeenCalled();
  });
});
