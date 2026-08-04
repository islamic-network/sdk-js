import { describe, expect, it } from "vitest";
import { ApiException, OneClient, OneRequests } from "../../src/index";

interface SeenRequest {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | null;
}

/** A stub fetch that records each request and serves a canned JSON body. */
const jsonFetch = (body: unknown, status = 200) => {
  const seen: SeenRequest[] = [];

  const fetchStub = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    seen.push({
      url: String(input),
      method: init?.method ?? "GET",
      headers: (init?.headers as Record<string, string>) ?? {},
      body: typeof init?.body === "string" ? init.body : null
    });

    return new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" }
    });
  };

  return { fetchStub, seen };
};

const SAVE = {
  app: "quran",
  type: "ayah",
  ref: "2:255",
  payload: { savedAt: 1722600000000, note: "Āyat al-Kursī" },
  createdAt: "2026-08-03T08:18:32Z",
  updatedAt: "2026-08-03T08:18:32Z"
};

describe("OneClient", () => {
  it("saves sends the bearer token and the optional type filter", async () => {
    const fixture = { code: 200, status: "OK", data: [SAVE] };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = OneClient.create({ fetch: fetchStub, token: "tok-123" });

    const response = await client.saves(new OneRequests.ListSavesRequest("quran", "ayah"));

    const url = new URL(seen[0]?.url ?? "");
    expect(url.origin + url.pathname).toBe("https://one.api.islamic.network/v1/quran/saves");
    expect(url.searchParams.get("type")).toBe("ayah");
    expect(seen[0]?.method).toBe("GET");
    expect(seen[0]?.headers["Authorization"]).toBe("Bearer tok-123");
    expect(response).toEqual(fixture);
  });

  it("save PUTs the JSON payload, keeping the colon in a quran ref verbatim", async () => {
    const fixture = { code: 201, status: "CREATED", data: SAVE };
    const { fetchStub, seen } = jsonFetch(fixture, 201);
    const client = OneClient.create({ fetch: fetchStub, token: "tok-123" });

    const response = await client.save(
      new OneRequests.PutSaveRequest("quran", "ayah", "2:255", {
        savedAt: 1722600000000,
        note: "Āyat al-Kursī"
      })
    );

    expect(seen[0]?.url).toBe("https://one.api.islamic.network/v1/quran/saves/ayah/2:255");
    expect(seen[0]?.method).toBe("PUT");
    expect(seen[0]?.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(seen[0]?.body ?? "")).toEqual({
      savedAt: 1722600000000,
      note: "Āyat al-Kursī"
    });
    expect(response.code).toBe(201);
  });

  it("unsave DELETEs and returns the deletion envelope", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: { app: "quotes", type: "quote", ref: "1234", deleted: true }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = OneClient.create({ fetch: fetchStub, token: "tok-123" });

    const response = await client.unsave(new OneRequests.DeleteSaveRequest("quotes", "quote", "1234"));

    expect(seen[0]?.url).toBe("https://one.api.islamic.network/v1/quotes/saves/quote/1234");
    expect(seen[0]?.method).toBe("DELETE");
    expect(seen[0]?.body).toBeNull();
    expect(response.data.deleted).toBe(true);
  });

  it("merge POSTs the items array and returns the authoritative list", async () => {
    const fixture = { code: 200, status: "OK", data: [SAVE] };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = OneClient.create({ fetch: fetchStub, token: "tok-123" });

    const items = [
      { type: "ayah" as const, ref: "1:1", payload: { savedAt: 1722600060000 } },
      { type: "ayah" as const, ref: "112:1", payload: { savedAt: 1722600180000 } }
    ];
    const response = await client.merge(new OneRequests.MergeSavesRequest("quran", items));

    expect(seen[0]?.url).toBe("https://one.api.islamic.network/v1/quran/saves/merge");
    expect(seen[0]?.method).toBe("POST");
    expect(JSON.parse(seen[0]?.body ?? "")).toEqual(items);
    expect(response).toEqual(fixture);
  });

  it("resolves an async token provider before every request", async () => {
    const fixture = { code: 200, status: "OK", data: [] };
    const { fetchStub, seen } = jsonFetch(fixture);
    const tokens = ["first", "second"];
    const client = OneClient.create({
      fetch: fetchStub,
      token: async () => tokens.shift() ?? "exhausted"
    });

    await client.saves(new OneRequests.ListSavesRequest("pray"));
    await client.saves(new OneRequests.ListSavesRequest("pray"));

    expect(seen[0]?.headers["Authorization"]).toBe("Bearer first");
    expect(seen[1]?.headers["Authorization"]).toBe("Bearer second");
  });

  it("throws before sending when no token was configured", async () => {
    const { fetchStub, seen } = jsonFetch({});
    const client = OneClient.create({ fetch: fetchStub });

    await expect(client.saves(new OneRequests.ListSavesRequest("quran"))).rejects.toThrow(
      /requires a token/
    );
    expect(seen).toHaveLength(0);
  });

  it("surfaces the API's 401 envelope as an ApiException", async () => {
    const { fetchStub } = jsonFetch({ code: 401, status: "UNAUTHORIZED", data: "No token found" }, 401);
    const client = OneClient.create({ fetch: fetchStub, token: "expired-or-not-sent" });

    const error = await client
      .saves(new OneRequests.ListSavesRequest("quran"))
      .then(() => null)
      .catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiException);
    expect((error as ApiException).statusCode).toBe(401);
    expect((error as ApiException).error?.data).toBe("No token found");
  });

  it("rejects a merge of more than 200 items before any request is made", () => {
    const items = Array.from({ length: 201 }, (_, i) => ({
      type: "quote" as const,
      ref: String(i + 1),
      payload: { savedAt: 1722600000000 }
    }));

    expect(() => new OneRequests.MergeSavesRequest("quotes", items)).toThrow(RangeError);
  });
});
