import { describe, expect, it } from "vitest";
import {
  EventsRequests,
  PeopleRequests,
  PrayRequests,
  QuotesRequests,
  StoriesRequests
} from "../../src/index";

describe("ilm PaginationOptions", () => {
  it("returns an empty query by default", () => {
    const options = new PrayRequests.PaginationOptions();

    expect(options.toQuery()).toEqual({});
  });

  it("sets page and limit when provided", () => {
    const options = new PrayRequests.PaginationOptions({ page: 3, limit: 200 });

    expect(options.toQuery()).toEqual({ page: 3, limit: 200 });
  });

  it("is re-exported by every domain's requests namespace", () => {
    expect(EventsRequests.PaginationOptions).toBe(PrayRequests.PaginationOptions);
    expect(PeopleRequests.PaginationOptions).toBe(PrayRequests.PaginationOptions);
    expect(QuotesRequests.PaginationOptions).toBe(PrayRequests.PaginationOptions);
    expect(StoriesRequests.PaginationOptions).toBe(PrayRequests.PaginationOptions);
  });
});

describe("pray requests", () => {
  it("builds static paths", () => {
    expect(new PrayRequests.MonthsRequest().path()).toBe("/months");
    expect(new PrayRequests.DaysRequest().path()).toBe("/days");
    expect(new PrayRequests.SalaatsRequest().path()).toBe("/salaats");
    expect(new PrayRequests.SalawaatsRequest().path()).toBe("/salawaats");
    expect(new PrayRequests.AdhkaarsRequest().path()).toBe("/adhkaars");
    expect(new PrayRequests.DuasRequest().path()).toBe("/duas");
  });

  it("builds calendar paths from Hijri numbers", () => {
    expect(new PrayRequests.CalendarMonthRequest(1).path()).toBe("/calendar/1");
    expect(new PrayRequests.CalendarDayRequest(1, 10).path()).toBe("/calendar/1/10");
  });

  it("builds calendar/today with an optional date", () => {
    const bare = new PrayRequests.CalendarTodayRequest();
    expect(bare.path()).toBe("/calendar/today");
    expect(bare.toQuery()).toEqual({});

    const dated = new PrayRequests.CalendarTodayRequest("08-07-2026");
    expect(dated.toQuery()).toEqual({ date: "08-07-2026" });
  });

  it("builds slug item paths with encoding", () => {
    expect(new PrayRequests.SalaatRequest("salat-al-tasbih").path()).toBe("/salaats/salat-al-tasbih");
    expect(new PrayRequests.ObservanceRequest("laylat-al-raghaib").path()).toBe("/observances/laylat-al-raghaib");
    expect(new PrayRequests.ObservancesRequest().path()).toBe("/observances");
    expect(new PrayRequests.SalawaatRequest("salawat-al-anbiya").path()).toBe("/salawaats/salawat-al-anbiya");
    expect(new PrayRequests.AdhkaarRequest("subhanallahi-milal-mizan").path()).toBe(
      "/adhkaars/subhanallahi-milal-mizan"
    );
    expect(new PrayRequests.DuaRequest("dua/of yunus").path()).toBe("/duas/dua%2Fof%20yunus");
  });

  it("passes pagination through list requests", () => {
    const request = new PrayRequests.SalaatsRequest(new PrayRequests.PaginationOptions({ page: 2, limit: 10 }));

    expect(request.toQuery()).toEqual({ page: 2, limit: 10 });
  });

  it("builds search with q, optional type and pagination", () => {
    const bare = new PrayRequests.SearchRequest("tasbih");
    expect(bare.path()).toBe("/search");
    expect(bare.toQuery()).toEqual({ q: "tasbih" });

    const filtered = new PrayRequests.SearchRequest(
      "tasbih",
      new PrayRequests.PaginationOptions({ page: 2, limit: 5 }),
      "salaats,adhkaars"
    );
    expect(filtered.toQuery()).toEqual({ q: "tasbih", type: "salaats,adhkaars", page: 2, limit: 5 });
  });
});

describe("events requests", () => {
  it("builds list and item paths", () => {
    expect(new EventsRequests.EventsRequest().path()).toBe("/events");
    expect(new EventsRequests.EventRequest("martyrdom-of-husayn").path()).toBe("/events/martyrdom-of-husayn");
    expect(new EventsRequests.PeopleRequest().path()).toBe("/people");
    expect(new EventsRequests.PersonEventsRequest("husayn-ibn-ali").path()).toBe(
      "/people/husayn-ibn-ali/events"
    );
  });

  it("adds the optional category filter", () => {
    expect(new EventsRequests.EventsRequest().toQuery()).toEqual({});
    const births = new EventsRequests.EventsRequest(new EventsRequests.PaginationOptions({ page: 2 }), "birth");
    expect(births.toQuery()).toEqual({ category: "birth", page: 2 });
  });

  it("builds calendar paths", () => {
    expect(new EventsRequests.CalendarMonthRequest(1).path()).toBe("/calendar/1");
    expect(new EventsRequests.CalendarDayRequest(1, 10).path()).toBe("/calendar/1/10");
    expect(new EventsRequests.CalendarTodayRequest("25-06-2026").toQuery()).toEqual({ date: "25-06-2026" });
  });

  it("builds search with q and pagination", () => {
    const request = new EventsRequests.SearchRequest(
      "karbala",
      new EventsRequests.PaginationOptions({ limit: 5 })
    );

    expect(request.path()).toBe("/search");
    expect(request.toQuery()).toEqual({ q: "karbala", limit: 5 });
  });
});

describe("people requests", () => {
  it("builds the registry list with an optional kind filter", () => {
    const bare = new PeopleRequests.PeopleRequest();
    expect(bare.path()).toBe("/people");
    expect(bare.toQuery()).toEqual({});

    const filtered = new PeopleRequests.PeopleRequest(
      "companion",
      new PeopleRequests.PaginationOptions({ page: 2 })
    );
    expect(filtered.toQuery()).toEqual({ kind: "companion", page: 2 });
  });

  it("builds item and sub-resource paths", () => {
    expect(new PeopleRequests.PersonRequest("husayn-ibn-ali").path()).toBe("/people/husayn-ibn-ali");
    expect(new PeopleRequests.PersonEventsRequest("husayn-ibn-ali").path()).toBe(
      "/people/husayn-ibn-ali/events"
    );
    expect(new PeopleRequests.PersonQuotesRequest("husayn-ibn-ali").path()).toBe(
      "/people/husayn-ibn-ali/quotes"
    );
  });

  it("builds search with q and pagination", () => {
    const request = new PeopleRequests.SearchRequest("husayn");

    expect(request.path()).toBe("/search");
    expect(request.toQuery()).toEqual({ q: "husayn" });
  });
});

describe("quotes requests", () => {
  it("builds the list with filters and pagination", () => {
    const bare = new QuotesRequests.QuotesRequest();
    expect(bare.path()).toBe("/quotes");
    expect(bare.toQuery()).toEqual({});

    const filtered = new QuotesRequests.QuotesRequest(
      new QuotesRequests.QuoteFilterOptions({ author: "bayazid-bistami", tag: "knowledge", lang: "ur", original: "ar" }),
      new QuotesRequests.PaginationOptions({ page: 1, limit: 2 })
    );
    expect(filtered.toQuery()).toEqual({
      author: "bayazid-bistami",
      tag: "knowledge",
      lang: "ur",
      original: "ar",
      page: 1,
      limit: 2
    });
  });

  it("builds item and random paths", () => {
    expect(new QuotesRequests.QuoteRequest(88).path()).toBe("/quotes/88");

    const random = new QuotesRequests.RandomQuoteRequest(
      new QuotesRequests.QuoteFilterOptions({ author: "bayazid-bistami" })
    );
    expect(random.path()).toBe("/quotes/random");
    expect(random.toQuery()).toEqual({ author: "bayazid-bistami" });
  });

  it("builds person quotes and search", () => {
    expect(new QuotesRequests.PersonQuotesRequest("bayazid-bistami").path()).toBe(
      "/people/bayazid-bistami/quotes"
    );
    expect(new QuotesRequests.SearchRequest("remembrance").toQuery()).toEqual({ q: "remembrance" });
  });
});

describe("stories requests", () => {
  it("builds the list with tag/person filters and pagination", () => {
    const bare = new StoriesRequests.StoriesRequest();
    expect(bare.path()).toBe("/stories");
    expect(bare.toQuery()).toEqual({});

    const filtered = new StoriesRequests.StoriesRequest(
      { tag: "remembrance", person: "jalal-ad-din-muhammad-rumi" },
      new StoriesRequests.PaginationOptions({ limit: 2 })
    );
    expect(filtered.toQuery()).toEqual({
      tag: "remembrance",
      person: "jalal-ad-din-muhammad-rumi",
      limit: 2
    });
  });

  it("builds item, tags, asset and search paths", () => {
    expect(new StoriesRequests.StoryRequest("one-thing-which-must-never-be-forgotten").path()).toBe(
      "/stories/one-thing-which-must-never-be-forgotten"
    );
    expect(new StoriesRequests.TagsRequest().path()).toBe("/tags");
    expect(new StoriesRequests.AssetRequest("00000000-0000-0000-0000-000000000000").path()).toBe(
      "/assets/00000000-0000-0000-0000-000000000000"
    );
    expect(new StoriesRequests.SearchRequest("forgotten").toQuery()).toEqual({ q: "forgotten" });
  });
});
